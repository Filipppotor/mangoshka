#!/bin/bash
# Запуск на VPS от root. Скачивает бота, спрашивает токен и ставит автозапуск.
set -e
D=/opt/mangoshka; mkdir -p $D
curl -fsSL https://github.com/Filipppotor/mangoshka/archive/refs/heads/main.tar.gz | tar xz --strip-components=1 -C $D mangoshka-main/bot.py mangoshka-main/assets
if ! grep -qs '^BOT_TOKEN=.' $D/.env; then
  read -rsp "Вставь токен от BotFather и нажми Enter (на экране его не видно): " T < /dev/tty; echo
  (umask 077; printf 'BOT_TOKEN=%s\nAPP_URL=https://filipppotor.github.io/mangoshka/\n' "$T" > $D/.env)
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
systemctl daemon-reload; systemctl enable mangoshka >/dev/null 2>&1; systemctl restart mangoshka; sleep 8
if systemctl is-active -q mangoshka && journalctl -u mangoshka -n 20 --no-pager | grep -q работает; then echo "Готово, бот запущен"
else journalctl -u mangoshka -n 5 --no-pager; if journalctl -u mangoshka -n 20 --no-pager | grep -q "не принял токен"; then rm -f $D/.env; systemctl stop mangoshka; echo "Токен не подошёл. Запусти ещё раз и вставь его заново"; else echo "Пришли этот текст Claude"; fi; fi
