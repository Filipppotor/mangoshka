/* Text order everywhere: [ru, uz, en, ja].  b: [kind, x%, y%, width%, tail, text]  c=caption s=speech x=sfx */
const LANGS = [['ru','Русский'],['uz','Özbekça'],['en','English'],['ja','日本語']];
const LIB = [
{ id:'tram', pal:'tram', g:['mystery','cozy'], cut:['t_arrive'],
  tl:['Последний трамвай','Oxirgi tramvay','The Last Tram','最終電車'],
  ds:['Каждую ночь в 03:03 по городу идёт трамвай №7. Кондуктор — кот, а пассажиры — вещи, которые кто-то потерял.','Har keça soat 03:03 da şahardan 7-tramvay ötadi. Konduktori — muşuk, yölovçilari esa — kimdir yöqotgan narsalar.','Every night at 03:03 tram No. 7 rolls through the city. Its conductor is a cat, and its passengers are things somebody lost.','毎晩3時3分、7番の電車が街を走る。車掌は猫。乗客は、誰かがなくした物たち。'],
  ch:[
   {n:['Ваш билет?','Çiptangiz bormi?','Ticket, please','切符を拝見'],p:0,f:[
    ['t_city',[['c',30,5,50,'',['03:03. Город спит.','03:03. Şahar uxlayapti.','03:03. The city is asleep.','3時3分。街は眠っている。']],['c',66,86,58,'',['Но один маршрут ещё работает.','Ammo bitta yönaliş hali işlayapti.','But one line is still running.','でも、一本だけまだ走っている。']]]],
    ['t_arrive',[['x',30,9,60,'',['ДЗЫНЬ!','JING!','DING!','チン！']]]],
    ['t_ticket',[['s',50,9,56,'b',['Доброй ночи. Ваш билет?','Xayrli tun. Çiptangiz bormi?','Good evening. Ticket, please?','こんばんは。切符を拝見します。']]]],
    ['t_umb',[['s',50,4,72,'b',['У меня нет билета. Меня вчера забыли под дождём...','Çiptam yöq. Keça meni yomğirda unutib ketişdi...','I don’t have one. Someone forgot me in the rain...','切符はないんです。昨日、雨の中に忘れられて…']]]],
    ['t_go',[['s',40,8,66,'b',['Тогда вам точно к нам. Мы возим потерянное.','Unda siz aynan biznikisiz. Biz yöqolganlarni taşiymiz.','Then you’re in the right place. We carry what’s been lost.','ではこちらへ。うちは「なくし物」を運ぶ電車です。']]]]]},
   {n:['Дверь на холме','Tepalikdagi eşik','The Door on the Hill','丘の上の扉'],p:10,f:[
    ['t_in',[['s',55,4,74,'b',['Я забыл, какую дверь открываю. Ключ без двери — просто железка.','Qaysi eşikni oçişimni unutdim. Eşiksiz kalit — şunçaki temir.','I forgot which door I open. A key with no door is just metal.','どの扉の鍵か忘れちゃった。扉のない鍵なんて、ただの鉄だよ。']],['c',50,84,76,'',['— Не волнуйтесь. Маршрут помнит.','— Xavotir olmang. Yöl eslaydi.','“Don’t worry. The route remembers.”','「ご心配なく。線路が覚えています」']]]],
    ['t_sky',[['x',25,7,46,'',['ВЖУХ','VIJJ','WHOOSH','ビュン']],['s',66,80,56,'',['Держитесь за поручни!','Tutqiçlarni uşlang!','Hold on tight!','つり革におつかまりください！']]]],
    ['t_door',[['s',33,18,56,'b',['Это она! Я её помню!','Bu öşa! Esladim!','That’s the one! I remember!','これだ！思い出した！']],['c',50,86,80,'',['Конечная. Ваша дверь ждала вас.','Oxirgi bekat. Eşigingiz sizni kutgan.','End of the line. Your door was waiting.','終点です。扉はずっと待っていましたよ。']]]]]},
   {n:['Что потерял кот','Muşuk nimani yöqotgan','What the Cat Lost','猫のなくし物'],p:15,f:[
    ['t_seat',[['s',64,5,62,'b',['А вы? Что потеряли вы?','Siz-çi? Siz nimani yöqotgansiz?','And you? What did you lose?','あなたは？何をなくしたんですか？']]]],
    ['t_eyes',[['s',50,3,60,'b',['Дом.','Uyimni.','Home.','家です。']],['c',50,82,80,'',['Двадцать зим назад.','Yigirma qiş oldin.','Twenty winters ago.','二十年前の冬に。']]]],
    ['t_window',[['c',40,3,72,'',['Трамвай остановился сам.','Tramvay özi töxtadi.','The tram stopped by itself.','電車がひとりでに止まった。']],['s',74,77,40,'t',['Мота?.. Это ты?','Mota?.. Bu senmi?','Mota?.. Is that you?','モタ？…あなたなの？']]]],
    ['t_hug',[['s',50,4,70,'b',['Ты опоздал к ужину, глупый.','Keçki ovqatga keçikding, tentakçam.','You’re late for dinner, silly.','晩ごはんに遅刻よ、おばかさん。']],['c',50,90,50,'',['Конец','Tamom','The End','おわり']]]]]}]},
{ id:'whale', pal:'whale', g:['fantasy','cozy'], cut:['w_talk'],
  tl:['Кит над маяком','Mayoq ustidagi kit','The Whale Above the Lighthouse','灯台の上のクジラ'],
  ds:['Корабли не приходят сто лет, но Ида каждый вечер зажигает маяк. Однажды на свет приплывает кто-то другой — по небу.','Yuz yildan beri kemalar kelmaydi, ammo Ida har oqşom mayoqni yoqadi. Bir kuni yoruğlikka boşqa kimdir keladi — osmondan.','No ship has come in a hundred years, yet Ida lights the lamp every evening. One night somebody else answers, and arrives by sky.','百年、船は来ない。それでもイーダは毎晩灯台をともす。ある夜、その光に誰かが応えた。空から。'],
  ch:[
   {n:['Не корабль','Kema emas','Not a Ship','船じゃない'],p:0,f:[
    ['w_sea',[['c',36,4,62,'',['Корабли не приходят уже сто лет.','Yuz yildan beri kemalar kelmaydi.','No ship has come for a hundred years.','もう百年、船は来ていない。']]]],
    ['w_clean',[['s',35,6,58,'b',['А лампу всё равно надо чистить.','Lampani esa baribir artiş kerak.','The lamp still needs cleaning, though.','それでもランプは磨かなきゃ。']]]],
    ['w_shadow',[['x',50,74,80,'',['У-У-У-У','U-U-U-U','OOOOOM','ウォォォン']]]],
    ['w_look',[['s',50,5,58,'b',['Это... не корабль.','Bu... kema emas.','That’s... not a ship.','あれは…船じゃない。']]]]]},
   {n:['Песня света','Yoruğlik qöşiği','Song of Light','光の歌'],p:10,f:[
    ['w_eye',[['s',50,81,62,'t',['Это ты нас звала?','Bizni sen çaqirdingmi?','Was it you who called us?','呼んだのは、君かい？']]]],
    ['w_talk',[['s',34,4,60,'b',['Я... просто включала свет.','Men... şunçaki çiroqni yoqardim.','I was... just turning on the light.','わたし…明かりをつけてただけ。']],['s',68,66,58,'t',['Сто лет подряд. Мы решили, что это песня.','Yuz yil ketma-ket. Biz buni qöşiq deb öyladik.','For a hundred years. We thought it was a song.','百年もね。だから、歌だと思ったんだ。']]]],
    ['w_sing',[['c',50,84,84,'',['С той ночи ей подпевали.','Öşa keçadan beri unga jör böluvçilar bor.','From that night on, someone sang along.','その夜から、一緒に歌う声ができた。']]]]]},
   {n:['Когда гаснет лампа','Lampa öçganda','When the Lamp Goes Out','灯りが消えた夜'],p:15,f:[
    ['w_dark',[['x',28,12,44,'',['ПУФ','PUF','PFFT','フッ']],['c',62,84,64,'',['Лампе было сто лет.','Lampa yuz yoşda edi.','The lamp was a hundred years old.','ランプは百歳だった。']]]],
    ['w_cry',[['s',50,4,72,'b',['Теперь вы меня не найдёте...','Endi meni topa olmaysizlar...','Now you’ll never find me...','もう、見つけてもらえない…']]]],
    ['w_star',[['s',66,3,58,'b',['Держи. Эта не гаснет.','Ma, ol. Bu öçmaydi.','Here. This one doesn’t go out.','ほら。これは消えないよ。']],['s',72,78,48,'',['Это же... звезда!','Axir bu... yulduz-ku!','But that’s... a star!','これって…星！？']]]],
    ['w_end',[['c',50,88,84,'',['А корабли? Корабли теперь тоже приходят.','Kemalar-çi? Endi kemalar ham keladi.','And the ships? They come now, too.','船？ええ、いまは船も来るよ。']]]]]}]},
{ id:'robot', pal:'robot', g:['scifi','drama'], cut:['r_dawn'],
  tl:['Один процент','Bir foiz','One Percent','１パーセント'],
  ds:['Робот Гайка 4812 дней считает мусор. Жизни вокруг — ноль процентов. Сегодня счётчик показал один.','Robot Gayka 4812 kundan beri çiqindi sanaydi. Atrofda hayot — nol foiz. Bugun hisoblagiç birni körsatdi.','Bolt the robot has been counting scrap for 4,812 days. Life around: zero percent. Today the counter said one.','ロボットのガイカは4812日間、ゴミを数えてきた。生命反応、0％。今日、その数字が1になった。'],
  ch:[
   {n:['Ошибка в расчётах','Hisobdagi xato','Calculation Error','計算エラー'],p:0,f:[
    ['r_scrap',[['c',34,4,56,'',['День 4812. Мусор: 100%. Жизнь: 0%.','4812-kun. Çiqindi: 100%. Hayot: 0%.','Day 4812. Scrap: 100%. Life: 0%.','4812日目。ゴミ100％。生命0％。']]]],
    ['r_find',[['s',36,4,62,'b',['Ошибка. Жизнь: 1%?!','Xato. Hayot: 1%?!','Error. Life: 1%?!','エラー。生命…1％？！']]]],
    ['r_hi',[['s',50,4,66,'b',['Привет, Один Процент.','Salom, Bir Foiz.','Hello, One Percent.','こんにちは、１パーセント。']]]]]},
   {n:['Буря','Böron','The Storm','嵐'],p:10,f:[
    ['r_storm',[['x',30,36,56,'',['БА-БАХ!','GUM-BUR!','KA-BOOM!','ドカーン！']]]],
    ['r_shield',[['s',50,3,80,'b',['Корпус: 92% ржавчины. Ему хватит.','Korpus: 92% zang. Unga yetadi.','Hull: 92% rust. Enough for one flower.','装甲、92％サビ。花一輪なら守れる。']]]],
    ['r_dawn',[['s',40,6,68,'b',['Буря: 0%. Мы: 2 из 2.','Böron: 0%. Biz: 2 tadan 2 ta.','Storm: 0%. Us: 2 out of 2.','嵐、0％。ぼくら、2分の2。']]]]]},
   {n:['Сто','Yuz','A Hundred','100'],p:15,f:[
    ['r_white',[['s',38,5,68,'b',['Ты стал белым. Это поломка?','Oqarib qolding. Bu nosozlikmi?','You turned white. Is that a malfunction?','白くなったね。故障かい？']]]],
    ['r_fly',[['s',36,24,58,'b',['Нет! Вернись!','Yöq! Qayt!','No! Come back!','だめだ！戻ってきて！']]]],
    ['r_wait',[['c',34,4,58,'',['День 5177. Жду.','5177-kun. Kutyapman.','Day 5177. Waiting.','5177日目。待機中。']]]],
    ['r_field',[['c',50,3,76,'',['День 5178. Жизнь: 100%.','5178-kun. Hayot: 100%.','Day 5178. Life: 100%.','5178日目。生命、100％。']]]]]}]},
];
const GEN = { mystery:['Мистика','Mistika','Mystery','ミステリー'], cozy:['Уютное','Samimiy','Cozy','ほっこり'], fantasy:['Фэнтези','Fentezi','Fantasy','ファンタジー'], scifi:['Фантастика','Fantastika','Sci-fi','SF'], drama:['Драма','Drama','Drama','ドラマ'] };
const TX = {
 pick:['На каком языке читаем?','Qaysi tilda öqiymiz?','Which language do you read in?','何語で読む？'],
 pick2:['Реплики в манге сразу будут на нём. Поменять можно даже посреди главы.','Mangadagi gaplar darhol şu tilda çiqadi. Bob ortasida ham almaştirsa böladi.','The speech bubbles switch to it. You can change it mid-chapter.','ふきだしがその言語になります。途中でも変えられます。'],
 hello:['Привет! Я Мангошка','Salom! Men Mangoşkaman','Hi! I’m Mangoshka','やあ！マンゴーシュカだよ'],
 go:['Начать читать','Öqişni boşlaş','Start reading','読みはじめる'],
 home:['Главная','Boş sahifa','Home','ホーム'], search:['Поиск','Qidiruv','Search','さがす'], shelf:['Полка','Tokça','Shelf','本棚'], me:['Профиль','Profil','Profile','マイページ'],
 cont:['Продолжить','Davom etiş','Continue','つづきを読む'], read:['Читать','Öqiş','Read','読む'], again:['Читать заново','Qayta öqiş','Read again','もう一度読む'],
 fresh:['Все истории','Barça hikoyalar','All stories','すべての作品'], ch:['Глава','Bob','Chapter','第'], chs:['Главы','Boblar','Chapters','チャプター'],
 free:['бесплатно','bepul','free','無料'], opened:['открыта','oçilgan','unlocked','購入済み'], readd:['прочитана','öqilgan','read','読了'],
 inLang:['Язык чтения','Öqiş tili','Reading language','読む言語'], ph:['Название или жанр','Nomi yoki janri','Title or genre','タイトル・ジャンル'], all:['Все','Hammasi','All','すべて'],
 none:['Ничего не нашлось','Heç narsa topilmadi','Nothing found','見つかりませんでした'], none2:['Попробуй другое слово или сбрось жанр.','Boşqa söz yozing yoki janrni bekor qiling.','Try another word or clear the genre.','別の言葉かジャンルで試してね。'], reset:['Сбросить','Tozalaş','Reset','リセット'],
 empty:['Полка пока пустая','Tokça hozirça böş','Your shelf is empty','本棚はまだ空っぽ'], empty2:['Нажми на закладку на странице истории, и она появится здесь.','Hikoya sahifasida xatçöpni bosing, u şu yerda paydo böladi.','Tap the bookmark on a story and it will show up here.','作品ページのしおりを押すと、ここに並びます。'], find:['Выбрать историю','Hikoya tanlaş','Find a story','作品をさがす'],
 saved:['Добавлено на полку','Tokçaga qöşildi','Added to shelf','本棚に追加しました'], unsaved:['Убрано с полки','Tokçadan olib taşlandi','Removed from shelf','本棚から外しました'],
 pay1:['Открыть главу','Bobni oçiş','Unlock chapter','チャプターを開く'], payBtn:['Открыть за','Oçiş:','Unlock for','開く：'], bal:['Баланс','Balans','Balance','残高'],
 demo:['Демо: настоящие звёзды не списываются.','Demo: haqiqiy yulduzlar yeçilmaydi.','Demo: no real Stars are charged.','デモ版：本物のスターは使われません。'], lack:['Не хватает','Yetişmaydi','You need','あと'],
 paid:['Глава открыта','Bob oçildi','Chapter unlocked','チャプター解放！'], topup:['Пополнить','Töldiriş','Top up','チャージ'], topT:['Пополнить звёзды','Yulduzlarni töldiriş','Top up Stars','スターをチャージ'], inv25:['Позвать друга и получить 25','Döstni taklif qilib, 25 ta oliş','Invite a friend, get 25','友だち招待で25もらう'],
 inv:['Позови друга','Döstingni çaqir','Invite a friend','友だちを招待'], inv2:['Друг заходит по твоей ссылке, ты получаешь 25 демо-звёзд.','Döstingiz havolangiz orqali kiradi, siz 25 demo yulduz olasiz.','A friend joins with your link, you get 25 demo Stars.','友だちがリンクから参加すると、デモスター25個。'], send:['Отправить другу','Döstga yuboriş','Send to a friend','友だちに送る'], copy:['Скопировать ссылку','Havoladan nusxa','Copy link','リンクをコピー'], copied:['Ссылка скопирована','Havola nusxalandi','Link copied','コピーしました'], friends:['Друзей пришло','Kelgan döstlar','Friends joined','参加した友だち'],
 invMsg:['Читаю мангу прямо в Telegram, переводы сразу на 4 языках. Заходи:','Mangani Telegramning özida öqiyapman, 4 tilda tarjimasi bor. Kir:','I’m reading manga right inside Telegram, in 4 languages. Join me:','Telegramでマンガ読んでるよ。4言語対応！'],
 uiL:['Язык приложения','Ilova tili','App language','アプリの言語'], theme:['Тема','Mavzu','Theme','テーマ'], auto:['Как в Telegram','Telegramdagidek','Match Telegram','Telegramに合わせる'], light:['Светлая','Yoruğ','Light','ライト'], dark:['Тёмная','Qoronği','Dark','ダーク'],
 nch:['Глав прочитано','Öqilgan boblar','Chapters read','読んだ話数'], guest:['Читатель','Öquvçi','Reader','読者'],
 set:['Настройки чтения','Öqiş sozlamalari','Reading settings','読書設定'], mode:['Режим','Rejim','Mode','モード'], strip:['Лента','Lenta','Scroll','縦スクロール'], pages:['Страницы','Sahifalar','Pages','ページ'], size:['Размер реплик','Gaplar ölçami','Text size','文字サイズ'], bg:['Фон','Fon','Background','背景'], bri:['Яркость','Yorqinlik','Brightness','明るさ'], spd:['Автопрокрутка','Avtomatik aylantiriş','Auto-scroll','自動スクロール'],
 next:['Дальше','Keyingisi','Next','次へ'], fin:['Конец истории','Hikoya tamom','End of story','完結'], more:['Читай следующую','Keyingi hikoyani öqing','Read this next','次はこちら'], toT:['К списку глав','Boblar röyxatiga','All chapters','チャプター一覧'], share:['Поделиться','Ulaşiş','Share','シェア'],
 hint:['Нажми на экран, чтобы показать кнопки','Tugmalarni körsatiş uçun ekranni bosing','Tap the screen to show controls','画面をタップでメニュー表示'], prog:['прочитано','öqildi','read','読了'], close:['Закрыть','Yopiş','Close','閉じる'], back:['Назад','Orqaga','Back','戻る'], star:['звёзд','yulduz','Stars','スター'],
};
if (typeof module !== 'undefined') module.exports = { LIB, LANGS, TX };
