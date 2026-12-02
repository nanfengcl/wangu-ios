#!/bin/bash
# 一键推送（SSH over 443，走 ~/.ssh/config 里的 github.com -> ssh.github.com:443）
set -e
cd "$(dirname "$0")"
echo "[1/3] 测试 SSH 身份"
ssh -T git@github.com 2>&1 | head -1 || true
echo "[2/3] 推送 main"
git push -u origin main
echo "[3/3] 完成"
git log --oneline -1
