# Мангошка

Telegram-бот и мини-аппка для чтения манги на русском, узбекском, английском и японском.

- `docs/` готовая мини-аппка, её раздаёт GitHub Pages
- `src/` исходники: `art.js` рисунок, `data.js` истории и тексты, `app.js` интерфейс
- `bot.py` бот, нужен только Python 3.9+
- `assets/` аватар и обложки

## Запуск

Бот: [@mangoshka_read_bot](https://t.me/mangoshka_read_bot). На сервере от root:

```
curl -fsSL https://raw.githubusercontent.com/Filipppotor/mangoshka/main/install.sh -o /tmp/m.sh && bash /tmp/m.sh
```

Скрипт спросит токен (@BotFather, `/mybots`, бот, API Token) и поставит автозапуск.

## Добавить свою мангу

Картинки глав кладутся в `docs/manga/...`, а история описывается в `docs/library.json`:

```json
[{"id":"moya", "g":["Драма"], "cover":"manga/moya/cover.jpg",
  "tl":{"ru":"Название","en":"Title"}, "ds":{"ru":"Описание"},
  "ch":[{"n":{"ru":"Глава"}, "p":0, "pages":{"ru":["manga/moya/1/01.jpg"],"en":["manga/moya/1/en01.jpg"]}}]}]
```

`p` это цена в демо-звёздах, 0 значит бесплатно. Звёзды ненастоящие: оплата в приложении только имитируется.

## Сборка

`npm i @fontsource/dela-gothic-one @fontsource-variable/golos-text @fontsource/balsamiq-sans lucide-static && python3 build.py`
