#!/bin/bash
# Запуск на VPS от root. Скачивает бота, спрашивает токен и ставит автозапуск.
set -e
D=/opt/mangoshka; R=https://raw.githubusercontent.com/Filipppotor/mangoshka/main
mkdir -p $D/assets
for f in bot.py assets/avatar.jpg assets/cover_ru.png assets/cover_en.png; do curl -fsSL "$R/$f" -o "$D/$f"; done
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
else journalctl -u mangoshka -n 5 --no-pager; rm -f $D/.env; systemctl stop mangoshka; echo "Не запустился. Проверь токен и запусти команду ещё раз"; fi
