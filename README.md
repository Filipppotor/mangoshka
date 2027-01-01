# Мангошка

Telegram-бот и мини-аппка для чтения манги на русском, узбекском, английском и японском.

- `docs/` готовая мини-аппка, её раздаёт GitHub Pages
- `docs/img/` кадры, обложки и постер (сделаны в Google Flow)
- `src/` исходники: `data.js` истории и тексты, `app.js` интерфейс
- `bot.py` бот, нужен только Python 3.9+
- `assets/` аватар и обложки

## Запуск

Бот: [@mangoshka_read_bot](https://t.me/mangoshka_read_bot). На сервере от root:

```
curl -fsSL https://raw.githubusercontent.com/Filipppotor/mangoshka/main/install.sh -o /tmp/m.sh && bash /tmp/m.sh
```

Скрипт спросит токен (@BotFather, `/mybots`, бот, API Token) и поставит автозапуск.

Эта же команда обновляет бота, токен второй раз не спрашивает. Ещё она предлагает автообновление: раз в 10 минут сервер забирает новую версию из этого репозитория. Отключить: `systemctl disable --now mangoshka-update.timer`.

## Напоминания

Раз в день в 19:00 по Ташкенту, шесть разных текстов с картинками по кругу. Час меняется строкой `REMIND_HOUR=20` в `/opt/mangoshka/.env`. Отписка: кнопка под сообщением или `/stop`.

## Добавить свою мангу

Картинки глав кладутся в `docs/manga/...`, а история описывается в `docs/library.json`:

```json
[{"id":"moya", "g":["Драма"], "cover":"manga/moya/cover.jpg",
  "tl":{"ru":"Название","en":"Title"}, "ds":{"ru":"Описание"},
  "ch":[{"n":{"ru":"Глава"}, "p":0, "pages":{"ru":["manga/moya/1/01.jpg"],"en":["manga/moya/1/en01.jpg"]}}]}]
```

`p` это цена в демо-звёздах, 0 значит бесплатно. Звёзды ненастоящие: оплата в приложении только имитируется.

## Сборка

`npm i @fontsource-variable/oswald @fontsource-variable/golos-text lucide-static && pip install pillow && python3 build.py`
