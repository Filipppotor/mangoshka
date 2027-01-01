#!/bin/bash
# Установка и обновление бота на VPS от root. Токен спрашивает только в первый раз.
set -e
D=/opt/mangoshka; U=mangoshka
id $U >/dev/null 2>&1 || useradd --system --home-dir $D --shell /usr/sbin/nologin $U   # бот работает без прав root
mkdir -p $D
curl -fsSL https://github.com/Filipppotor/mangoshka/archive/refs/heads/main.tar.gz | tar xz --strip-components=1 -C $D mangoshka-main/bot.py mangoshka-main/assets mangoshka-main/update.sh
if ! grep -qs '^BOT_TOKEN=.' $D/.env; then
  read -rsp "Вставь токен от BotFather и нажми Enter (на экране его не видно): " T < /dev/tty; echo
  (umask 077; printf 'BOT_TOKEN=%s\nAPP_URL=https://filipppotor.github.io/mangoshka/\n' "$T" > $D/.env)
fi
chown -R $U:$U $D; chmod 600 $D/.env
cat > /etc/systemd/system/mangoshka.service <<S
[Unit]
Description=Mangoshka bot
After=network-online.target
Wants=network-online.target
[Service]
User=$U
WorkingDirectory=$D
ExecStart=/usr/bin/python3 $D/bot.py
Restart=always
RestartSec=5
[Install]
WantedBy=multi-user.target
S
cat > /etc/systemd/system/mangoshka-update.service <<S
[Unit]
Description=Mangoshka update from GitHub
[Service]
Type=oneshot
User=$U
ExecStart=/bin/bash $D/update.sh
S
cat > /etc/systemd/system/mangoshka-update.timer <<S
[Unit]
Description=Mangoshka update every 10 minutes
[Timer]
OnBootSec=5min
OnUnitActiveSec=10min
[Install]
WantedBy=timers.target
S
systemctl daemon-reload
if ! systemctl is-enabled -q mangoshka-update.timer 2>/dev/null; then
  echo; echo "Обновлять бота автоматически с твоего GitHub (Filipppotor/mangoshka)?"
  echo "Тогда пароль больше не понадобится. Отключить: systemctl disable --now mangoshka-update.timer"
  read -rp "Нажми y и Enter, если да. Просто Enter, если нет: " A < /dev/tty || A=
  case "$A" in y|Y|н|Н|д|Д|да|Да|yes) systemctl enable --now mangoshka-update.timer >/dev/null 2>&1; echo "Автообновление включено";; *) echo "Автообновление не включено";; esac
fi
systemctl enable mangoshka >/dev/null 2>&1; S=$(date '+%Y-%m-%d %H:%M:%S'); systemctl restart mangoshka
for i in $(seq 1 30); do sleep 2; journalctl -u mangoshka --since "$S" --no-pager | grep -qE "работает|не принял токен" && break; done
if journalctl -u mangoshka --since "$S" --no-pager | grep -q работает; then echo; echo "Готово, бот запущен"
elif journalctl -u mangoshka --since "$S" --no-pager | grep -q "не принял токен"; then rm -f $D/.env; systemctl stop mangoshka; echo "Токен не подошёл. Запусти ещё раз и вставь его заново"
else journalctl -u mangoshka -n 8 --no-pager; echo "Пришли этот текст Claude"; fi
