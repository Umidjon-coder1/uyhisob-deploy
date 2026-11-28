#!/bin/bash
# Mini DevOps: test -> build -> joylashtirish -> tekshirish
set -e
cd "$(dirname "$0")/.."
VERSIYA=$(git rev-parse --short HEAD)
echo "== [1/5] Paketlar (versiya $VERSIYA)"
npm ci --silent
npm ci --silent --prefix client
echo "== [2/5] Testlar"
npm test --silent
echo "== [3/5] Frontend build"
npm run build --prefix client --silent
echo "== [4/5] Joylashtirish"
sudo rsync -a --delete client/dist/ /var/www/uyhisob/
APP_VERSION=$VERSIYA pm2 startOrReload ecosystem.config.js --env production --update-env > /dev/null
sudo nginx -t -q && sudo nginx -s reload
echo "== [5/5] Tekshirish"
sleep 2
curl -sf http://localhost:8080/api/holat && echo
echo "Deploy muvaffaqiyatli: $VERSIYA"
