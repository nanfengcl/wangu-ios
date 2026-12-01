# 万古仙途 · iOS 出包仓库（推上去自动构建 ipa）

一个**可以直接 push 到 GitHub、由云端 macOS 构建出 ipa** 的最小仓库。
你不需要 Mac，也不需要 Xcode —— 编译在 GitHub 的 `macos-14` runner 上跑。

---

## 这个仓库里有什么

```
.
├─ .github/workflows/ios.yml   云端构建流程（手动触发）
├─ game/index.html             游戏本体（76MB，单文件）
└─ ios/
   ├─ project.yml              XcodeGen 工程描述
   ├─ Sources/
   │  ├─ AppDelegate.swift
   │  ├─ GameViewController.swift   WKWebView + 强制横屏 + 存档备份
   │  └─ Info.plist               只允许横屏
   ├─ Resources/www/panel.js    内建辅助面板（注入到游戏里）
   ├─ Assets.xcassets/…         App 图标（1024）
   └─ build.sh                 一键 archive → ipa
```

**已经按"横屏游戏"配好了**：`Info.plist` 里 `UISupportedInterfaceOrientations` 只有
`LandscapeLeft / LandscapeRight`，所以启动就是横屏，不跟随手机方向 —— 这就是原生 App 才有的效果
（网页做不到，iOS 不支持 `screen.orientation.lock()`）。

---

## 三步出包

### 1. 在 GitHub 建一个空仓库

网页 → New repository → 名字随意（如 `wangu-ios`）→ **不要**勾 README/gitignore/license。

### 2. 推送（本目录已经 git init 并提交好了）

```bash
cd workbench/wangu-xiantu/ios-ipa
git remote add origin https://github.com/<你的用户名>/wangu-ios.git
git push -u origin main
```

> 76MB 推一次大概几分钟。之后改代码再推就很快（游戏文件不变，git 不会重传）。

### 3. 触发构建

仓库页 → **Actions** → 左侧 `build-ipa` → 右侧 **Run workflow** → 再点绿色按钮。

约 3~5 分钟后，页面下方 **Artifacts** 出现 `Wangu-unsigned-ipa` → 下载 → 解压得到 `Wangu.ipa`。

### 4. 交签名

把 `Wangu.ipa` 丢给你的签名服务（企业签 / 超级签 / AltStore）重签 → 安装。

---

## 可选：不想把 76MB 提交进仓库

两种替代，任选：

**A. 用 URL 下载**（构建时才拉）
把 `index.html` 放到任意能直链的地方（自己的服务器、对象存储、GitHub Release），
然后：仓库 Settings → Secrets → 新建 `GAME_URL` = 那个地址。
或者每次手动触发时在 `game_url` 输入框里填。

**B. 用 Git LFS**
```bash
git lfs install
git lfs track "game/index.html"
```
（对 76MB 不是必须，直接提交也可以，只要单文件 <100MB。）

---

## 产物说明

| 项 | 值 |
|---|---|
| 格式 | 未签名 `.ipa`（`Payload/WanguXiantu.app`） |
| 大小 | 约 80MB（游戏本体 76MB + 壳） |
| 架构 | arm64 |
| 最低系统 | iOS 13.0 |
| 显示名 | 万古仙途 |
| 方向 | **仅横屏** |
| Bundle ID | `com.example.wanguxiantu` ← 建议改成你自己的 |

改 Bundle ID：`ios/project.yml` 里的 `PRODUCT_BUNDLE_IDENTIFIER`。

---

## 内建辅助面板（随包发布，不需要电脑/调试端口）

App 里自带「辅助」面板，注入方式是 `WKUserScript`（`atDocumentEnd`），**不改游戏文件一个字节**。

- **入口**：屏幕右下角圆形的「辅」字球。手机上没键盘（F9 用不了），点它开关面板
- **面板功能**（与桌面版同一份 `panel.js`）：

| 区块 | 内容 |
|---|---|
| 实时状态 | 境界 / 修为 / 灵石 / 灵晶 / 仙玉，500ms 刷新 |
| 开关 | 道具不消耗、数值锁定 |
| 道具 | 搜索（名称或 id）→ 18 个分类 chips → 选中改数量（上限 999999） |
| 货币 | 全拉满 / 各 +1亿 / 修为×10 / 清零 |
| 其它 | **立即存档**（走原生备份）、**导出存档**（系统分享面板） |

- 面板可拖动、可折叠，被游戏重绘冲掉会自动重挂
- 手机端的「立即存档」不是写 `gameAPI`（那是 Electron 的），而是通过 `webkit.messageHandlers` 调原生，把 localStorage 备份到 `Documents/save-backup.json`

源码在 `ios/Resources/www/panel.js`（由桌面版的 `tools/wangu_panel.js` 拷贝而来，本仓库内为唯一副本）。

---

## 壳做了什么（对游戏代码零改动）

游戏自带 `desktopStorage()` 判断：检测不到 Electron / 没有 `?desktop=1` 时用 `localStorage` 存档，
所以直接塞进 WKWebView 就能跑，一行游戏代码都不用改。

壳负责处理 iOS 特有的坑：

| 坑 | 处理 |
|---|---|
| 方向 | Info.plist + `supportedInterfaceOrientations` 锁横屏 |
| localStorage 落盘 | `WKWebsiteDataStore.default()` |
| 系统清缓存丢档 | 进后台/退出/内存告警时备份到 `Documents/save-backup.json`，启动自动还原 |
| 存档导出 | 右上角「存档」按钮 → 系统分享面板 |
| 76MB 单页被系统杀 | `webViewWebContentProcessDidTerminate` 里先存盘再 reload |
| 刘海/圆角 | 按 `safeAreaInsets` 做 16:9 等比居中（黑边填充，不拉伸） |
| 屏幕 16:9 vs 手机 19.5:9 | 同上，等比居中 |
| 双击缩放/长按菜单 | 注入 viewport + 拦 `gesturestart`/`dblclick` |
| 音频要用户手势 | 首次触摸 `AudioContext.resume()` |
| 挂机锁屏 | `isIdleTimerDisabled = true` |

---

## 常见报错对照

| 现象 | 原因 / 处理 |
|---|---|
| Actions 里 `找不到 index.html` | `game/index.html` 没推上去，或 `game_url` 填错 |
| `xcodegen: command not found` | workflow 里有 `brew install xcodegen`，若失败看该步骤日志 |
| `No signing certificate found` | 用的是未签名模式就不该出现；若设了 `TEAMID` 才会走签名 |
| 装上去白屏 | 检查 `Resources/www` 文件夹引用（`project.yml` 里必须指向 `Resources/www`，不是 `Resources`） |
| 装上去竖屏 | 你装的包不是这个工程编出来的，或签名服务改了 Info.plist |
| 存档在，但一进游戏就没了 | 检查是否被系统清理了 localStorage；看「存档」按钮能否导出 |

---

## 版权

游戏本体（万古仙途 EA 0.4.2）版权归原作者。**自己装自己玩没问题**；
对外分发、上架 App Store 需授权，且纯 WebView 套壳过不了苹果 4.2 审核。
