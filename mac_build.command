#!/bin/bash
# 双击运行（macOS）。在借来的 Mac 上也能一把梭：检查环境 → 装 xcodegen → 构建 ipa
cd "$(dirname "$0")" || exit 1

echo "=================================================="
echo "  万古仙途 · iOS 构建向导"
echo "=================================================="
echo

# ---------- 1. 环境自检 ----------
fail=0

echo "[1/6] 系统信息"
sw_vers
echo

echo "[2/6] Xcode"
if ! xcodebuild -version 2>/dev/null; then
  echo "  ✗ 没有找到 Xcode"
  echo "    去 App Store 搜 Xcode 安装（约 12GB，装完至少打开一次同意协议）"
  echo "    或者：xcode-select --install 装命令行工具（只能编 Mac 程序，编不了 iOS）"
  fail=1
else
  xcodebuild -version | sed 's/^/  /'
fi
echo

echo "[3/6] 磁盘空间"
avail=$(df -g / | awk 'NR==2 {print $4}')
echo "  可用：${avail} GB"
if [ "${avail:-0}" -lt 15 ]; then
  echo "  ✗ 建议至少 15GB（Xcode 缓存 + 构建产物）"
  fail=1
fi
echo

if [ "$fail" = "1" ]; then
  echo "❌ 环境不满足，先解决上面的 ✗ 再运行本脚本。"
  echo
  read -n 1 -s -r -p "按任意键关闭…"
  exit 1
fi

# ---------- 2. xcodegen ----------
echo "[4/6] xcodegen"
if ! command -v xcodegen >/dev/null 2>&1; then
  if command -v brew >/dev/null 2>&1; then
    echo "  未安装，用 Homebrew 装（约 1 分钟）…"
    brew install xcodegen || { echo "  ✗ 安装失败"; read -n 1 -s -r -p "按任意键关闭…"; exit 1; }
  else
    echo "  ✗ 既没有 xcodegen 也没有 Homebrew"
    echo "    方案 A：先装 Homebrew  https://brew.sh"
    echo "    方案 B：手动下载 xcodegen（解压后把可执行文件放到 /usr/local/bin）"
    echo "           https://github.com/yonaskolb/XcodeGen/releases"
    read -n 1 -s -r -p "按任意键关闭…"
    exit 1
  fi
else
  echo "  已安装：$(xcodegen --version 2>/dev/null | head -1)"
fi
echo

# ---------- 3. 询问 Team ID ----------
echo "[5/6] 签名方式"
echo "  直接回车 = 出【未签名 ipa】（交给你的签名服务重签）"
echo "  输入 Team ID = 用你自己的开发者账号签名（Xcode 里登录过才有）"
read -r -p "  Team ID（可留空）: " TEAMID
echo

# ---------- 4. 构建 ----------
echo "[6/6] 开始构建（首次约 3~5 分钟）"
echo
if [ -n "$TEAMID" ]; then
  TEAMID="$TEAMID" ./ios/build.sh
else
  ./ios/build.sh
fi
rc=$?
echo
if [ $rc -ne 0 ]; then
  echo "❌ 构建失败，日志往上翻。把报错贴给我。"
  read -n 1 -s -r -p "按任意键关闭…"
  exit $rc
fi

echo "=================================================="
echo "  ✅ 完成"
echo "=================================================="
ls -lh ios/build/Wangu.ipa 2>/dev/null
echo
echo "ipa 位置：$(pwd)/ios/build/Wangu.ipa"
open -R ios/build/Wangu.ipa 2>/dev/null
read -n 1 -s -r -p "按任意键关闭…"
