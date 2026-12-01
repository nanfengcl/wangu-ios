import UIKit
import WebKit

final class GameViewController: UIViewController, WKScriptMessageHandler {

    private var webView: WKWebView!
    private var spinner: UIActivityIndicatorView!
    private var exportButton: UIButton!

    private let bg = UIColor(red: 0.047, green: 0.067, blue: 0.055, alpha: 1.0)
    private var backupURL: URL {
        let dir = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
        return dir.appendingPathComponent("save-backup.json")
    }

    // MARK: - 生命周期

    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .landscape }
    override var prefersStatusBarHidden: Bool { true }
    override var prefersHomeIndicatorAutoHidden: Bool { true }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = bg
        setupWebView()
        setupSpinner()
        setupExportButton()
        loadGame()

        NotificationCenter.default.addObserver(self,
            selector: #selector(appDidEnterBackground),
            name: UIApplication.didEnterBackgroundNotification, object: nil)
        NotificationCenter.default.addObserver(self,
            selector: #selector(appWillTerminate),
            name: UIApplication.willTerminateNotification, object: nil)
    }

    // MARK: - WebView

    private func setupWebView() {
        let cfg = WKWebViewConfiguration()
        cfg.websiteDataStore = .default()                    // localStorage 真正落盘
        cfg.allowsInlineMediaPlayback = true
        cfg.mediaTypesRequiringUserActionForPlayback = .audio
        cfg.suppressesIncrementalRendering = false

        let ucc = WKUserContentController()
        ucc.addUserScript(WKUserScript(source: Self.injectJS,
                                       injectionTime: .atDocumentStart,
                                       forMainFrameOnly: true))
        // 存档恢复：必须早于页面脚本，否则会被游戏初始化时的空档覆盖
        if let restore = restoreUserScript() { ucc.addUserScript(restore) }

        // 宿主标识 + 原生桥：内建面板据此启用「悬浮球 + 原生存档」
        ucc.addUserScript(WKUserScript(source: Self.hostJS,
                                       injectionTime: .atDocumentStart,
                                       forMainFrameOnly: true))

        // 内建辅助面板（与桌面 CDP 注入的是同一份 panel.js）
        if let panelURL = Bundle.main.url(forResource: "panel", withExtension: "js", subdirectory: "www"),
           let panelJS = try? String(contentsOf: panelURL, encoding: .utf8) {
            ucc.addUserScript(WKUserScript(source: panelJS,
                                           injectionTime: .atDocumentEnd,
                                           forMainFrameOnly: true))
            print("[wangu] 内建面板已注入 \(panelJS.count) 字节")
        } else {
            print("[wangu] ⚠️ panel.js 未打包，辅助面板不可用")
        }
        ucc.add(self, name: "wangu")
        cfg.userContentController = ucc

        webView = WKWebView(frame: .zero, configuration: cfg)
        webView.navigationDelegate = self
        webView.backgroundColor = bg
        webView.isOpaque = false
        webView.scrollView.bounces = false
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.allowsBackForwardNavigationGestures = false
        webView.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(webView)
    }

    private func setupSpinner() {
        spinner = UIActivityIndicatorView(style: .large)
        spinner.color = UIColor(red: 0.91, green: 0.84, blue: 0.63, alpha: 1)
        spinner.translatesAutoresizingMaskIntoConstraints = false
        spinner.startAnimating()
        view.addSubview(spinner)
        NSLayoutConstraint.activate([
            spinner.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            spinner.centerYAnchor.constraint(equalTo: view.centerYAnchor),
        ])
    }

    private func setupExportButton() {
        exportButton = UIButton(type: .system)
        exportButton.setTitle("存档", for: .normal)
        exportButton.titleLabel?.font = .systemFont(ofSize: 12, weight: .semibold)
        exportButton.setTitleColor(UIColor(red: 0.91, green: 0.84, blue: 0.63, alpha: 0.95), for: .normal)
        exportButton.backgroundColor = UIColor.black.withAlphaComponent(0.35)
        exportButton.layer.cornerRadius = 8
        exportButton.layer.borderWidth = 1
        exportButton.layer.borderColor = UIColor(red: 0.91, green: 0.84, blue: 0.63, alpha: 0.35).cgColor
        exportButton.translatesAutoresizingMaskIntoConstraints = false
        exportButton.addTarget(self, action: #selector(exportTapped), for: .touchUpInside)
        view.addSubview(exportButton)
        NSLayoutConstraint.activate([
            exportButton.trailingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.trailingAnchor, constant: -10),
            exportButton.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor, constant: 10),
            exportButton.widthAnchor.constraint(equalToConstant: 54),
            exportButton.heightAnchor.constraint(equalToConstant: 30),
        ])
    }

    private func loadGame() {
        guard let dir = Bundle.main.url(forResource: "www", withExtension: nil) else {
            showFatal("bundle 里没有 www 目录，检查 build.sh 是否拷贝了 index.html")
            return
        }
        let file = dir.appendingPathComponent("index.html")
        guard FileManager.default.fileExists(atPath: file.path) else {
            showFatal("www/index.html 不存在，先跑 build.sh")
            return
        }
        webView.loadFileURL(file, allowingReadAccessTo: dir)
    }

    // MARK: - 布局：16:9 等比居中，黑边填充（不拉伸变形）

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        let safe = view.bounds.inset(by: view.safeAreaInsets)
        let aspect: CGFloat = 16.0 / 9.0
        var w = safe.width
        var h = w / aspect
        if h > safe.height { h = safe.height; w = h * aspect }
        webView.frame = CGRect(x: safe.midX - w / 2, y: safe.midY - h / 2, width: w, height: h)
    }

    // MARK: - JS 注入：禁缩放 / 解锁音频

    /// 宿主标识 + 原生桥（在 documentStart 注入，面板在 documentEnd 才能读到）
    private static let hostJS = """
    window.__wanguHost = 'ios';
    window.__wanguNative = {
      backup: function(){ try{ window.webkit.messageHandlers.wangu.postMessage({cmd:'backup'}); }catch(e){} },
      export: function(){ try{ window.webkit.messageHandlers.wangu.postMessage({cmd:'export'}); }catch(e){} }
    };
    """

    private static let injectJS = """
    (function(){
      var m = document.querySelector('meta[name=viewport]');
      if (m) { m.setAttribute('content','width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover'); }
      else { m = document.createElement('meta'); m.name='viewport';
             m.content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover';
             document.head.appendChild(m); }
      document.addEventListener('gesturestart', function(e){ e.preventDefault(); }, {passive:false});
      document.addEventListener('dblclick', function(e){ e.preventDefault(); }, {passive:false});
      var unlocked = false;
      function unlock(){
        if (unlocked) return; unlocked = true;
        try { var C = window.AudioContext || window.webkitAudioContext;
              if (C) { var ctx = new C(); if (ctx.state === 'suspended') ctx.resume(); } } catch(e){}
      }
      ['touchstart','touchend','mousedown','keydown'].forEach(function(ev){
        window.addEventListener(ev, unlock, {passive:true});
      });
    })();
    """

    // MARK: - 存档备份 / 恢复

    private func dumpLocalStorage(_ done: ((String?) -> Void)? = nil) {
        let js = """
        (function(){ try {
          var o = {};
          for (var i = 0; i < localStorage.length; i++) {
            var k = localStorage.key(i); o[k] = localStorage.getItem(k);
          }
          return JSON.stringify(o);
        } catch(e) { return ''; } })()
        """
        webView.evaluateJavaScript(js) { value, _ in
            done?(value as? String)
        }
    }

    private func writeBackup() {
        dumpLocalStorage { json in
            guard let json = json, !json.isEmpty, json != "{}" else { return }
            do {
                try json.data(using: .utf8)?.write(to: self.backupURL, options: .atomic)
                print("[wangu] backup ok \(json.count) bytes")
            } catch { print("[wangu] backup fail \(error)") }
        }
    }

    /// 生成"页面脚本执行前把备份灌回 localStorage"的用户脚本。
    /// 为什么必须在 atDocumentStart：游戏一加载就会读档、并且可能立刻写入一份空存档，
    /// 如果等页面加载完再恢复，就会因 localStorage.length > 0 而跳过，备份永远恢复不了。
    private func restoreUserScript() -> WKUserScript? {
        guard FileManager.default.fileExists(atPath: backupURL.path),
              let data = try? Data(contentsOf: backupURL),
              let json = String(data: data, encoding: .utf8),
              !json.isEmpty, json != "{}" else { return nil }

        let js = """
        (function(){ try {
          if (localStorage.length > 0) return;   // 已有存档就不动
          var o = \(json);
          for (var k in o) { if (Object.prototype.hasOwnProperty.call(o,k)) localStorage.setItem(k, o[k]); }
        } catch(e){} })();
        """
        return WKUserScript(source: js, injectionTime: .atDocumentStart, forMainFrameOnly: true)
    }

    @objc private func appDidEnterBackground() { writeBackup() }
    @objc private func appWillTerminate() { writeBackup() }

    // MARK: - 导出存档

    @objc private func exportTapped() {
        dumpLocalStorage { json in
            guard let json = json, !json.isEmpty else { return }
            let tmp = FileManager.default.temporaryDirectory
                .appendingPathComponent("万古仙途-存档-\(Int(Date().timeIntervalSince1970)).json")
            try? json.data(using: .utf8)?.write(to: tmp)
            let vc = UIActivityViewController(activityItems: [tmp], applicationActivities: nil)
            vc.popoverPresentationController?.sourceView = self.exportButton
            self.present(vc, animated: true)
        }
    }

    // MARK: - 错误提示

    private func showFatal(_ msg: String) {
        spinner.stopAnimating()
        let label = UILabel()
        label.text = msg
        label.textColor = .white
        label.numberOfLines = 0
        label.textAlignment = .center
        label.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(label)
        NSLayoutConstraint.activate([
            label.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            label.centerYAnchor.constraint(equalTo: view.centerYAnchor),
            label.widthAnchor.constraint(lessThanOrEqualTo: view.widthAnchor, multiplier: 0.8),
        ])
    }

    // MARK: - WKScriptMessageHandler（预留：网页可 postMessage('wangu', ...)）

    func userContentController(_ ucc: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any],
              let cmd = body["cmd"] as? String else {
            print("[wangu] msg: \(message.body)")
            return
        }
        switch cmd {
        case "backup":
            writeBackup()
            print("[wangu] 面板请求存档备份")
        case "export":
            exportTapped()
            print("[wangu] 面板请求导出存档")
        default:
            print("[wangu] 未知指令: \(cmd)")
        }
    }

    // 内存告警：76MB 单页 + 大量 DOM 节点，先存盘再说
    override func didReceiveMemoryWarning() {
        super.didReceiveMemoryWarning()
        writeBackup()
    }

    deinit {
        webView?.configuration.userContentController.removeScriptMessageHandler(forName: "wangu")
        NotificationCenter.default.removeObserver(self)
    }
}

// MARK: - 导航与内存

extension GameViewController: WKNavigationDelegate {
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        spinner.stopAnimating()
    }
    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        spinner.stopAnimating()
        showFatal("加载失败：\(error.localizedDescription)")
    }
    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        spinner.stopAnimating()
        showFatal("加载失败：\(error.localizedDescription)")
    }
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        // 76MB 单页在低内存设备上可能被 jetsam 杀掉 → 存盘后重载
        writeBackup()
        webView.reload()
    }
}
