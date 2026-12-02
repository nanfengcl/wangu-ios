#!/bin/bash
# 万古仙途 iOS 构建（在 macOS / GitHub Actions macos runner 上跑）
#   ./build.sh               → 未签名 ipa（给第三方签名服务）
#   TEAMID=XXXXXXX ./build.sh → 用自己开发者账号签名
set -euo pipefail
cd "$(dirname "$0")"

# 游戏文件查找顺序：仓库内 game/index.html → 本地提取目录
CANDIDATES=(
  "../game/index.html"
  "../../extracted/wangu/index.html"
  "../extracted/wangu/index.html"
)
GAME=""
for c in "${CANDIDATES[@]}"; do
  if [ -f "$c" ]; then GAME="$c"; break; fi
done

if [ -z "$GAME" ]; then
  echo "[x] 找不到 index.html。以下位置都没有："
  for c in "${CANDIDATES[@]}"; do echo "      $c"; done
  echo "    把游戏文件放到 game/index.html，或在 workflow 里用 GAME_URL 下载"
  exit 1
fi

echo "[1/4] 游戏文件: $GAME ($(du -h "$GAME" | cut -f1))"
mkdir -p Resources/www
cp "$GAME" Resources/www/index.html
ls -lh Resources/www/index.html

echo "[2/4] 生成 Xcode 工程 ..."
if ! command -v xcodegen >/dev/null 2>&1; then
  echo "    安装 xcodegen ..."
  brew install xcodegen
fi
xcodegen generate

echo "[3/4] 编译 archive ..."
rm -rf build
if [ -n "${TEAMID:-}" ]; then
  echo "    签名模式 TEAMID=$TEAMID"
  xcodebuild -project WanguXiantu.xcodeproj -scheme WanguXiantu \
    -configuration Release -sdk iphoneos \
    -archivePath build/Wangu.xcarchive \
    DEVELOPMENT_TEAM="$TEAMID" CODE_SIGN_STYLE=Automatic \
    -allowProvisioningUpdates archive
else
  echo "    未签名模式（给签名服务用）"
  xcodebuild -project WanguXiantu.xcodeproj -scheme WanguXiantu \
    -configuration Release -sdk iphoneos \
    -archivePath build/Wangu.xcarchive \
    CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO CODE_SIGN_IDENTITY="" archive
fi

echo "[4/4] 打 ipa ..."
APP="build/Wangu.xcarchive/Products/Applications/WanguXiantu.app"
[ -d "$APP" ] || APP=$(find build/Wangu.xcarchive/Products/Applications -maxdepth 1 -name "*.app" | head -1)
mkdir -p build/Payload
cp -R "$APP" build/Payload/
( cd build && rm -f Wangu.ipa && zip -qry Wangu.ipa Payload )
ls -lh build/Wangu.ipa
echo
echo "✅ 完成 → ios/build/Wangu.ipa"

# build trigger 20261202-180648

# retrigger 184841
