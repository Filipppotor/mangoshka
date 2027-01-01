#!/bin/bash
# Берёт свежую версию с GitHub. Бот сам замечает новый bot.py и перезапускается.
set -e
D=$(dirname "$(readlink -f "$0")"); N=$(mktemp -d "$D/.new.XXXX"); trap 'rm -rf "$N"' EXIT
curl -fsSL "${SRC:-https://github.com/Filipppotor/mangoshka/archive/refs/heads/main.tar.gz}" | tar xz --strip-components=1 -C "$N"
python3 -c 'import ast,sys; ast.parse(open(sys.argv[1], encoding="utf-8").read())' "$N/bot.py"
if diff -rq "$N/assets" "$D/assets" >/dev/null && cmp -s "$N/bot.py" "$D/bot.py"; then exit 0; fi
cp -r "$N/assets/." "$D/assets/"
mv "$N/bot.py" "$D/bot.py"; touch "$D/bot.py"; echo "обновлено"
