#!/usr/bin/env python3
"""Добавляет или обновляет мангу из готовых страниц.  python3 add_manga.py ПАПКА

ПАПКА/manga.json   {"id":"moya-manga", "g":["action"], "tl":{"ru":"Название","en":"Title"}, "ds":{"ru":"Описание"},
                    "ch":[{"n":{"ru":"Название главы"}, "p":0}, {"n":{"ru":"Вторая"}, "p":10}]}
ПАПКА/cover.jpg    вертикальная обложка
ПАПКА/1/ru/*.jpg   страницы главы 1 на русском, порядок по имени файла; другие языки в 1/uz, 1/en, 1/ja
Если файлы страниц уже загружены, папку главы можно не класть: старые страницы останутся."""
import json, pathlib, re, sys
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parent; L = ('ru', 'uz', 'en', 'ja'); EXT = {'.jpg', '.jpeg', '.png', '.webp'}
num = lambda p: [int(x) if x.isdigit() else x.lower() for x in re.split(r'(\d+)', p.name)]
def conv(src, dst, w):
    im = Image.open(src).convert('RGB')
    if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    parts = [im.crop((0, y, im.width, min(y + 8000, im.height))) for y in range(0, im.height, 8000)]  # webp не бывает выше 16383
    out = []
    for i, q in enumerate(parts):
        f = dst if len(parts) == 1 else dst.with_name(f'{dst.stem}-{i+1}.webp'); f.parent.mkdir(parents=True, exist_ok=True)
        q.save(f, quality=82, method=6); out.append([f.relative_to(ROOT / 'docs').as_posix(), q.width, q.height])
    return out
def main(src):
    m = json.loads((src / 'manga.json').read_text(encoding='utf-8')); i = m['id']
    if not re.fullmatch(r'[a-z0-9-]{2,30}', i): sys.exit('id: только a-z, 0-9 и дефис, 2-30 знаков')
    if re.search(r"id:'%s'" % i, (ROOT / 'src/data.js').read_text(encoding='utf-8')): sys.exit(f'id {i} уже занят встроенной историей')
    for k in ('tl', 'ds', 'ch', 'g'):
        if not m.get(k): sys.exit(f'в manga.json нет {k}')
    lf = ROOT / 'docs/library.json'; lib = json.loads(lf.read_text(encoding='utf-8')); old = next((x for x in lib if x['id'] == i), {})
    d = ROOT / 'docs/manga' / i; c = next((p for p in src.iterdir() if p.stem == 'cover' and p.suffix.lower() in EXT), None)
    if c: m['cover'] = conv(c, d / 'cover.webp', 900)[0][0]
    elif old.get('cover'): m['cover'] = old['cover']
    else: sys.exit('нет cover.jpg')
    for n, ch in enumerate(m['ch'], 1):
        ch.setdefault('p', 0); ch['pages'] = dict(old.get('ch', [{}] * n)[n-1].get('pages', {})) if len(old.get('ch', [])) >= n else {}
        for l in L:
            fs = sorted((p for p in (src / str(n) / l).glob('*') if p.suffix.lower() in EXT), key=num)
            if fs:
                for f in (d / str(n) / l).glob('*.webp'): f.unlink()
                ch['pages'][l] = [x for k, f in enumerate(fs, 1) for x in conv(f, d / str(n) / l / f'{k:03}.webp', 1080)]
        if not ch['pages']: sys.exit(f'глава {n}: нет страниц')
        print(f'глава {n}:', {l: len(v) for l, v in ch['pages'].items()}, 'цена', ch['p'])
    lf.write_text(json.dumps([m] + [x for x in lib if x['id'] != i], ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    tf = ROOT / 'assets/titles.json'; t = json.loads(tf.read_text(encoding='utf-8')) if tf.exists() else {}
    t[i] = m['tl']; tf.write_text(json.dumps(t, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print('готово: docs/library.json, docs/manga/' + i, f'({sum(f.stat().st_size for f in d.rglob("*.webp")) // 1024} КБ). Осталось git commit и push')
if __name__ == '__main__': main(pathlib.Path(sys.argv[1])) if len(sys.argv) == 2 else sys.exit(__doc__)
