#!/bin/bash
# Запуск на VPS от root: bash install.sh
set -e
D=/opt/mangoshka; mkdir -p $D; cp -r "$(dirname "$(readlink -f "$0")")"/{bot.py,assets} $D/
if [ ! -f $D/.env ]; then
  read -rsp "Вставь токен от BotFather (на экране его не видно): " T; echo
  printf 'BOT_TOKEN=%s\nAPP_URL=%s\n' "$T" "${APP_URL:-https://filipppotor.github.io/mangoshka/}" > $D/.env; chmod 600 $D/.env
fi
cat > /etc/systemd/system/mangoshka.service <<S
[Unit]
Description=Mangoshka bot
After=network-online.target
Wants=network-online.target
[Service]
WorkingDirectory=$D
ExecStart=/usr/bin/python3 $D/bot.py
Restart=always
RestartSec=5
[Install]
WantedBy=multi-user.target
S
systemctl daemon-reload; systemctl enable mangoshka >/dev/null 2>&1; systemctl restart mangoshka; sleep 4; journalctl -u mangoshka -n 4 --no-pager
