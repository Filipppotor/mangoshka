#!/usr/bin/env python3
"""Мангошка: бот-читалка. Только стандартная библиотека Python 3.9+.
Настройки в файле .env рядом:  BOT_TOKEN=...   APP_URL=https://..."""
import datetime, json, os, pathlib, re, sys, time, urllib.error, urllib.parse, urllib.request, uuid

ROOT = pathlib.Path(__file__).resolve().parent
if (ROOT / '.env').exists():
    for line in (ROOT / '.env').read_text(encoding='utf-8-sig').splitlines():
        if '=' in line and not line.lstrip().startswith('#'):
            k, v = line.split('=', 1); os.environ.setdefault(k.strip(), v.strip().strip('"\''))
TOKEN, APP = os.environ.get('BOT_TOKEN', ''), os.environ.get('APP_URL', '').split('?')[0]
API = os.environ.get('TG_API', 'https://api.telegram.org')
if not TOKEN or not APP.startswith('https://'): sys.exit('Заполни .env: BOT_TOKEN и APP_URL (адрес на https://)')
DB = ROOT / 'users.json'
CLOSED = os.environ.get('CLOSED_URL', '')  # закрытый раздел: адрес получают только CLOSED_USERS (id и username через запятую)
CLOSED_USERS = {n.strip().lstrip('@').lower() for n in os.environ.get('CLOSED_USERS', '').split(',')} - {''}
L = ('ru', 'uz', 'en', 'ja'); NAMES = {'ru': 'Русский', 'uz': 'Özbekça', 'en': 'English', 'ja': '日本語'}
TITLES = {'glass': ('Стеклянный клинок', 'Şişa tiğ', 'The Glass Blade', '硝子の刃'), 'duke': ('Контракт с зимним герцогом', 'Qiş gersogi bilan şartnoma', 'Contract with the Winter Duke', '冬の公爵との契約'), 'ash': ('Пепел тысячи мечей', 'Ming qiliç kuli', 'Ashes of a Thousand Swords', '千剣の灰')}
HOUR, TZ = int(os.environ.get('REMIND_HOUR', 19)), datetime.timezone(datetime.timedelta(hours=5))  # напоминание в 19:00 по Ташкенту
DAILY = [  # (история, текст на ru, uz, en, ja); картинка assets/dayN.jpg, меняется каждый день
 ('glass', ('Небо над Ташкентом треснуло. А у курьера остался один заказ.', 'Toşkent osmoni yorildi. Kuryerda esa bitta buyurtma qoldi.', 'The sky over Tashkent has cracked. And the courier has one order left.', 'タシケントの空が割れた。配達員に残された荷物は、あと一つ。')),
 ('duke', ('«Улыбайтесь. И не касайтесь правой руки». Что будет, если коснуться?', '«Jilmaying. Va öng qölimga tegmang». Tegsa nima böladi?', '“Smile. And do not touch my right hand.” What happens if she does?', '「笑って。右手には触れるな」。もし触れたら？')),
 ('ash', ('Бандит потребовал чужой меч. Он ещё не знает, у кого.', 'Qaroqçi birovning qiliçini talab qildi. Kimdanligini hali bilmaydi.', 'The bandit demanded a stranger’s sword. He doesn’t know whose yet.', '山賊は剣を寄こせと言った。相手が誰かも知らずに。')),
 ('glass', ('Четыре года клинок искала Ночная служба. А выбрал он курьера.', 'Tungi xizmat bu tiğni tört yil qidirdi. U esa kuryerni tanladi.', 'The Night Service hunted the blade for four years. It chose a courier.', '夜間局が四年探した剣。選ばれたのは配達員だった。')),
 ('duke', ('Пункт седьмой никто не дочитывает. Элиана дочитала.', 'Yettinçi bandni heç kim oxirigaça öqimaydi. Eliana öqidi.', 'Nobody reads clause seven to the end. Eliana did.', '第七条を最後まで読む者はいない。エリアナは読んだ。')),
 ('ash', ('Десять лет он не вынимал меч. Сегодня на дороге стоит та, ради кого его вынимают.', 'Ön yil qiliçini suğurmadi. Bugun yölda uni suğurişga arziydigan ayol turibdi.', 'Ten years without drawing his sword. Tonight the one worth drawing it for stands on the road.', '十年抜かなかった剣。今夜、道の先に立つのは、抜くに値する相手。')),
]
T = {
 'off': ('Не напоминать', 'Eslatma kerak emas', 'Stop reminders', 'お知らせを停止'), 'on': ('Включить снова', 'Qayta yoqiş', 'Turn back on', '再開する'),
 'offd': ('Больше не напоминаю. Вернуть можно кнопкой ниже или командой /remind.', 'Endi eslatmayman. Quyidagi tugma yoki /remind bilan qayta yoqasiz.', 'No more reminders. Turn them back on below or with /remind.', 'お知らせを停止しました。下のボタンか /remind で再開できます。'),
 'ond': ('Напоминаю раз в день, вечером. Выключить: /stop', 'Kuniga bir marta, keçqurun eslataman. Öçiriş: /stop', 'One reminder a day, in the evening. Turn off: /stop', '1日1回、夜にお知らせします。停止は /stop'),
 'post': ('Пост для пересылки', 'Ulaşiş uçun post', 'Post to forward', '転送用の投稿'),
 'postt': ('<b>Мангошка: манхва прямо в Telegram</b>\n\nКурьер с мечом из стекла. Герцог, которого нельзя трогать. Мастер, который не вынимает меч.\n\nЧитай на русском, узбекском, английском или японском. Первые главы бесплатные.', '<b>Mangoşka: manhva Telegramning özida</b>\n\nŞişa qiliçli kuryer. Tegib bölmaydigan gersog. Qiliçini suğurmaydigan usta.\n\nRus, özbek, ingliz yoki yapon tilida öqi. Birinçi boblar bepul.', '<b>Mangoshka: manhwa right inside Telegram</b>\n\nA courier with a glass sword. A duke no one may touch. A master who never draws his blade.\n\nRead in Russian, Uzbek, English or Japanese. First chapters are free.', '<b>マンゴーシュカ：Telegramで読むマンファ</b>\n\n硝子の剣を持つ配達員。触れてはならない公爵。剣を抜かない達人。\n\nロシア語、ウズベク語、英語、日本語で。第1話は無料。'),
 'posth': ('Готово. Перешли пост выше друзьям или в канал: кнопка в нём ведёт по твоей ссылке.', 'Tayyor. Yuqoridagi postni döstlarga yoki kanalga yubor: tugma sening havolangga olib boradi.', 'Done. Forward the post above to friends or a channel: its button carries your link.', '完成。上の投稿を友だちやチャンネルに転送してね。ボタンはあなたのリンクにつながります。'),
 'hi': ('<b>Привет, {n}. Я Мангошка.</b>\n\nЧитай манхву прямо в Telegram: лентой или страницами, на русском, узбекском, английском и японском. Место, где ты остановился, я запомню.\n\nПервая глава каждой истории бесплатная.',
        '<b>Salom, {n}! Men Mangoşkaman.</b>\n\nMangani Telegramning özida öqi: lenta yoki sahifalab, rus, özbek, ingliz va yapon tillarida. Qayerda töxtaganingni eslab qolaman.\n\nHar bir hikoyaning birinçi bobi bepul.',
        '<b>Hi {n}, I’m Mangoshka.</b>\n\nRead manga right inside Telegram: scroll or flip pages, in Russian, Uzbek, English and Japanese. I’ll keep your place.\n\nThe first chapter of every story is free.',
        '<b>{n}さん、こんにちは。マンゴーシュカです。</b>\n\nTelegramの中でマンガが読めます。縦スクロールでもページ送りでも。ロシア語、ウズベク語、英語、日本語に対応。続きもちゃんと覚えています。\n\nどの作品も第1話は無料です。'),
 'title': ('<b>{t}</b>\n\nТебе посоветовали эту историю. Открывай, первая глава бесплатная.', '<b>{t}</b>\n\nSenga şu hikoyani tavsiya qilişdi. Oçib kör, birinçi bob bepul.', '<b>{t}</b>\n\nSomeone recommended this story to you. Open it, the first chapter is free.', '<b>{t}</b>\n\nおすすめの作品が届きました。第1話は無料です。'),
 'read': ('Читать манхву', 'Manhva öqiş', 'Read manhwa', 'マンファを読む'), 'readt': ('Открыть историю', 'Hikoyani oçiş', 'Open the story', '作品を開く'),
 'inv': ('Позвать друга', 'Döstni çaqiriş', 'Invite a friend', '友だちを招待'), 'lang': ('Язык', 'Til', 'Language', '言語'), 'help': ('Как это работает', 'Bu qanday işlaydi', 'How it works', '使い方'), 'back': ('Назад', 'Orqaga', 'Back', '戻る'), 'menu': ('Читать', 'Öqiş', 'Read', '読む'),
 'pick': ('<b>На каком языке читаем?</b>\n\nНа нём будут и реплики в манге, и сам бот.', '<b>Qaysi tilda öqiymiz?</b>\n\nMangadagi gaplar ham, bot ham şu tilda böladi.', '<b>Which language do you read in?</b>\n\nBoth the speech bubbles and the bot will use it.', '<b>何語で読みますか？</b>\n\nふきだしもボットもこの言語になります。'),
 'invite': ('<b>Позови друга и получи 25 ⭐</b>\n\nТвоя ссылка:\n{u}\n\nДрузей пришло: {c}', '<b>Döstingni çaqir va 25 ⭐ ol</b>\n\nHavolang:\n{u}\n\nKelgan döstlar: {c}', '<b>Invite a friend, get 25 ⭐</b>\n\nYour link:\n{u}\n\nFriends joined: {c}', '<b>友だちを招待して25 ⭐</b>\n\nあなたのリンク：\n{u}\n\n参加した友だち：{c}'),
 'send': ('Отправить другу', 'Döstga yuboriş', 'Send to a friend', '友だちに送る'), 'msg': ('Читаю мангу прямо в Telegram, на 4 языках. Заходи:', 'Mangani Telegramning özida öqiyapman, 4 tilda. Kir:', 'I’m reading manga right inside Telegram, in 4 languages. Join me:', 'Telegramでマンガ読んでるよ。4言語対応！'),
 'joined': ('По твоей ссылке пришёл друг: +25 ⭐. Открой читалку кнопкой ниже, и они появятся на балансе.', 'Havolang orqali döst keldi: +25 ⭐. Quyidagi tugma bilan oç, ular balansda körinadi.', 'A friend joined with your link: +25 ⭐. Open the reader below to see them in your balance.', '友だちが参加しました：+25 ⭐。下のボタンから開くと残高に反映されます。'),
 'how': ('<b>Как это работает</b>\n\n1. Нажми «Читать манхву» и выбери историю.\n2. Язык меняется кнопкой сверху, даже посреди главы.\n3. Закрытые главы открываются за звёзды ⭐. Сейчас это демо: настоящие звёзды не списываются.\n4. За каждого друга по твоей ссылке +25 ⭐.\n\n/read читать\n/invite позвать друга\n/post пост для пересылки\n/lang язык\n/stop не напоминать',
         '<b>Bu qanday işlaydi</b>\n\n1. «Manhva öqiş» tugmasini bosib, hikoya tanla.\n2. Til yuqoridagi tugma bilan almaşadi, hatto bob ortasida ham.\n3. Yopiq boblar yulduzlar ⭐ bilan oçiladi. Hozir bu demo: haqiqiy yulduzlar yeçilmaydi.\n4. Havolang orqali kelgan har bir döst uçun +25 ⭐.\n\n/read öqiş\n/invite döstni çaqiriş\n/post ulaşiş uçun post\n/lang til\n/stop eslatmaslik',
         '<b>How it works</b>\n\n1. Tap “Read manhwa” and pick a story.\n2. Switch language with the button at the top, even mid-chapter.\n3. Locked chapters open with Stars ⭐. This is a demo: no real Stars are charged.\n4. Every friend who joins with your link gives you +25 ⭐.\n\n/read read\n/invite invite a friend\n/post post to forward\n/lang language\n/stop stop reminders',
         '<b>使い方</b>\n\n1. 「マンファを読む」を押して作品を選びます。\n2. 言語は上のボタンで、途中でも変えられます。\n3. ロックされた話はスター⭐で開きます。デモ版なので本物のスターは使われません。\n4. あなたのリンクから友だちが参加すると+25 ⭐。\n\n/read 読む\n/invite 招待\n/post 転送用の投稿\n/lang 言語\n/stop お知らせを停止'),
 'desc': ('Манхва прямо в Telegram: лента или страницы, 4 языка, закладки и место, где ты остановился. Нажми «Старт», первая глава бесплатная.', 'Manga Telegramning özida: lenta yoki sahifalar, 4 til, xatçöplar. «Start»ni bos, birinçi bob bepul.', 'Manga right inside Telegram: scroll or pages, 4 languages, bookmarks and your place saved. Press Start, the first chapter is free.', 'Telegramで読めるマンガ。縦スクロールとページ送り、4言語、しおり機能つき。第1話は無料です。'),
 'short': ('Манхва на 4 языках, прямо в Telegram', '4 tilda manga öqiş', 'Manga reader in 4 languages', '4言語対応マンガリーダー'), 'name': ('Мангошка, читай манхву', 'Mangoşka, manhva öqiş', 'Mangoshka, manhwa reader', 'マンゴーシュカ'),
}
try: db = json.loads(DB.read_text(encoding='utf-8'))
except FileNotFoundError: db = {'users': {}, 'files': {}}
try:  # названия манги, добавленной через add_manga.py
    for k, v in json.loads((ROOT / 'assets' / 'titles.json').read_text(encoding='utf-8')).items(): TITLES.setdefault(k, tuple(v.get(l) or v.get('ru') or next(iter(v.values())) for l in L))
except (FileNotFoundError, ValueError): pass
def save():
    tmp = DB.with_suffix('.tmp'); tmp.write_text(json.dumps(db, ensure_ascii=False), encoding='utf-8'); os.replace(tmp, DB)

class TgError(Exception): pass
def call(method, files=None, _try=0, **p):
    p = {k: v if isinstance(v, str) else json.dumps(v, ensure_ascii=False) for k, v in p.items() if v is not None}
    if files:
        b = uuid.uuid4().hex; body = b''
        for k, v in p.items(): body += f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
        for k, f in files.items(): body += f'--{b}\r\nContent-Disposition: form-data; name="{k}"; filename="{f.name}"\r\nContent-Type: application/octet-stream\r\n\r\n'.encode() + f.read_bytes() + b'\r\n'
        req = urllib.request.Request(f'{API}/bot{TOKEN}/{method}', body + f'--{b}--\r\n'.encode(), {'Content-Type': f'multipart/form-data; boundary={b}'})
    else: req = urllib.request.Request(f'{API}/bot{TOKEN}/{method}', urllib.parse.urlencode(p).encode())
    try:
        with urllib.request.urlopen(req, timeout=70) as r: return json.load(r)['result']
    except urllib.error.HTTPError as e:
        try: d = json.load(e)
        except ValueError: d = {}
        if e.code == 429 and _try < 3: time.sleep(d.get('parameters', {}).get('retry_after', 2)); return call(method, files, _try + 1, **p)
        raise TgError(f'{method}: {e.code} {d.get("description", "")}') from None
def soft(method, **p):
    try: return call(method, **p)
    except (TgError, OSError) as e: print('пропущено:', e); return None

esc = lambda s: s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
def app(uid, title=None):
    u = db['users'][uid]; q = {'b': ME, 'r': u['refs'], 'l': u['lang']}
    if title: q['t'] = title
    if CLOSED and {uid, u.get('un')} & CLOSED_USERS: q['c'] = CLOSED
    return {'url': APP + '?' + urllib.parse.urlencode(q)}
def t(uid, k, **f): return T[k][L.index(db['users'][uid]['lang'])].format(**f)
def main_kb(uid, title=None):
    rows = [[{'text': t(uid, 'readt' if title else 'read'), 'web_app': app(uid, title), 'style': 'success'}]]
    return {'inline_keyboard': rows + [[{'text': t(uid, 'inv'), 'callback_data': 'inv'}], [{'text': t(uid, 'lang'), 'callback_data': 'lang'}, {'text': t(uid, 'help'), 'callback_data': 'help'}]]}
def back(uid): return [{'text': t(uid, 'back'), 'callback_data': 'home'}]
def link(uid): return f'https://t.me/{ME}?start=r{uid}'
def view(uid, k, title=None):
    if k == 'lang':
        b = [{'text': NAMES[l], 'callback_data': 'l:' + l, **({'style': 'primary'} if l == db['users'][uid]['lang'] else {})} for l in L]
        return t(uid, 'pick'), {'inline_keyboard': [b[:2], b[2:], back(uid)]}
    if k == 'inv':
        s = 'https://t.me/share/url?' + urllib.parse.urlencode({'url': link(uid), 'text': t(uid, 'msg')}, quote_via=urllib.parse.quote)
        return t(uid, 'invite', u=link(uid), c=db['users'][uid]['refs']), {'inline_keyboard': [[{'text': t(uid, 'post'), 'callback_data': 'post', 'style': 'success'}], [{'text': t(uid, 'send'), 'url': s}], back(uid)]}
    if k == 'help': return t(uid, 'how'), {'inline_keyboard': [[{'text': t(uid, 'read'), 'web_app': app(uid)}], back(uid)]}
    if title: return t(uid, 'title', t=TITLES[title][L.index(db['users'][uid]['lang'])]), main_kb(uid, title)
    return t(uid, 'hi', n=esc(db['users'][uid].get('name') or '🥭')), main_kb(uid)
def pic(uid, name, text, kb):
    f = ROOT / 'assets' / f'{name}.jpg'; key = f'{name}:{f.stat().st_size}'; fid = db['files'].get(key)  # сменилась картинка, сменится и ключ
    a = dict(chat_id=uid, caption=text, parse_mode='HTML', reply_markup=kb)
    if fid:
        try: return call('sendPhoto', photo=fid, **a)
        except TgError as e:
            if 'file' not in str(e).lower(): raise
    m = call('sendPhoto', files={'photo': f}, **a); db['files'][key] = m['photo'][-1]['file_id']; save(); return m
def cover(uid): return 'cover_ru' if db['users'][uid]['lang'] == 'ru' else 'cover_en'
def photo(uid, text, kb): return pic(uid, cover(uid), text, kb)
def post(uid):  # кнопка со ссылкой сохраняется при пересылке
    pic(uid, cover(uid), t(uid, 'postt'), {'inline_keyboard': [[{'text': t(uid, 'read'), 'url': link(uid)}]]}); call('sendMessage', chat_id=uid, text=t(uid, 'posth'))
def remind(uid, on):
    db['users'][uid]['off'] = not on; save()
    call('sendMessage', chat_id=uid, text=t(uid, 'ond' if on else 'offd'), **({} if on else {'reply_markup': {'inline_keyboard': [[{'text': t(uid, 'on'), 'callback_data': 'on'}]]}}))

def due(now=None):
    """Кому сегодня ещё не напомнили. Окно: с HOUR и ещё 3 часа, новичкам первые 12 часов не пишем."""
    now = now or datetime.datetime.now(TZ); day = now.strftime('%Y-%m-%d')
    if not HOUR <= now.hour < HOUR + 3: return day, []
    return day, [u for u, v in db['users'].items() if not v.get('off') and not v.get('gone') and v.get('day') != day and now.timestamp() - v.get('since', 0) > 43200]
def daily(now=None, n=20):
    day, ids = due(now); k = datetime.date.fromisoformat(day).toordinal() % len(DAILY); title, texts = DAILY[k]
    for uid in ids[:n]:
        db['users'][uid]['day'] = day; save()  # сначала отметка: лучше пропустить, чем прислать дважды
        kb = {'inline_keyboard': [[{'text': t(uid, 'readt'), 'web_app': app(uid, title), 'style': 'success'}], [{'text': t(uid, 'off'), 'callback_data': 'off'}]]}
        try: pic(uid, f'day{k}', f"<b>{TITLES[title][L.index(db['users'][uid]['lang'])]}</b>\n\n{texts[L.index(db['users'][uid]['lang'])]}", kb)
        except TgError as e:
            if ' 403 ' in str(e) or 'chat not found' in str(e): db['users'][uid]['gone'] = True; save()  # бота заблокировали
            else: print('напоминание:', e, flush=True)
        except OSError as e: print('напоминание:', e, flush=True)
        time.sleep(.05)
    return len(ids) > n
def menu(uid): soft('setChatMenuButton', chat_id=uid, menu_button={'type': 'web_app', 'text': t(uid, 'menu'), 'web_app': app(uid)})

def on_message(m):
    if m['chat']['type'] != 'private' or 'from' not in m: return
    f, uid, text = m['from'], str(m['from']['id']), m.get('text', ''); new = uid not in db['users']
    if new:
        lc = (f.get('language_code') or 'ru')[:2]; db['users'][uid] = {'lang': lc if lc in L else 'ru', 'refs': 0, 'since': int(time.time())}
    db['users'][uid]['un'] = (f.get('username') or '').lower(); db['users'][uid]['name'] = f.get('first_name', '')[:40]; db['users'][uid].pop('gone', None); save()
    cmd, _, arg = text.partition(' '); cmd = cmd.split('@')[0]; title = None
    if cmd == '/start':
        x = re.fullmatch(r'r(\d+)|t_([a-z0-9-]+?)_(\d+)', arg.strip()); ref = x and (x[1] or x[3]); title = x[2] if x and x[2] in TITLES else None
        if new and ref and ref != uid and ref in db['users']:
            db['users'][ref]['refs'] += 1; db['users'][uid]['by'] = ref; save(); menu(ref)
            soft('sendMessage', chat_id=ref, text=t(ref, 'joined'), reply_markup={'inline_keyboard': [[{'text': t(ref, 'read'), 'web_app': app(ref)}]]})
    if new or cmd == '/start': menu(uid)
    if cmd == '/post': return post(uid)
    if cmd in ('/stop', '/remind'): return remind(uid, cmd == '/remind')
    photo(uid, *view(uid, {'/lang': 'lang', '/invite': 'inv', '/help': 'help'}.get(cmd, 'home'), title))
def on_callback(c):
    uid, d = str(c['from']['id']), c.get('data', ''); soft('answerCallbackQuery', callback_query_id=c['id'])
    if uid not in db['users']: db['users'][uid] = {'lang': 'ru', 'refs': 0, 'name': c['from'].get('first_name', '')[:40]}
    if d.startswith('l:') and d[2:] in L: db['users'][uid]['lang'] = d[2:]; save(); menu(uid); d = 'home'
    if d == 'post': return post(uid)
    if d in ('off', 'on'): return remind(uid, d == 'on')
    m = c.get('message')
    if not m: return
    text, kb = view(uid, d)
    try: call('editMessageCaption', chat_id=m['chat']['id'], message_id=m['message_id'], caption=text, parse_mode='HTML', reply_markup=kb)
    except TgError as e:
        if 'not modified' not in str(e): photo(uid, text, kb)

def setup():
    for i, l in enumerate(L):
        c = [{'command': k, 'description': T[v][i]} for k, v in (('read', 'read'), ('invite', 'inv'), ('post', 'post'), ('lang', 'lang'), ('help', 'help'), ('stop', 'off'))]
        for lc in ([None, l] if l == 'ru' else [l]):
            x = {'language_code': lc} if lc else {}
            soft('setMyCommands', commands=c, **x)
            for meth, arg, key in (('setMyName', 'name', 'name'), ('setMyDescription', 'description', 'desc'), ('setMyShortDescription', 'short_description', 'short')): soft(meth, **{arg: T[key][i]}, **x)
    soft('setMyProfilePhoto', photo={'type': 'static', 'photo': 'attach://pic'}, files={'pic': ROOT / 'assets' / 'avatar.jpg'})
    soft('setChatMenuButton', menu_button={'type': 'web_app', 'text': T['menu'][0], 'web_app': {'url': f'{APP}?b={ME}'}})
if __name__ == '__main__':
    while True:
        try: ME = call('getMe')['username']; break
        except TgError as e: sys.exit(f'Telegram не принял токен: {e}')
        except OSError as e: print('нет связи, повтор:', e); time.sleep(5)
    stamp = f'{ME}|{APP}|2'
    if db.get('setup') != stamp: call('deleteWebhook'); setup(); db['setup'] = stamp; save()
    print(f'@{ME} работает', flush=True); off = 0
    me = pathlib.Path(__file__); born = me.stat().st_mtime
    while True:
        if me.stat().st_mtime != born: sys.exit('вышла новая версия, перезапуск')  # поднимет systemd
        more = daily()
        try: ups = call('getUpdates', offset=off, timeout=0 if more else 50, allowed_updates=['message', 'callback_query'])
        except (TgError, OSError, ValueError) as e: print('связь:', e, flush=True); time.sleep(3); continue
        for u in ups:
            off = u['update_id'] + 1
            try: on_message(u['message']) if 'message' in u else on_callback(u['callback_query'])
            except Exception as e: print('ошибка:', type(e).__name__, e, flush=True)
