/* Порядок языков: [ru, uz, en, ja]. Кадр: [картинка, реплики, пропорция]. Реплика: [вид, место, текст].
   Вид: s речь, t мысль, v голос, c рамка, x звук, e конец. Место: t/b верх/низ кадра + l/r */
const LANGS = [['ru','Русский'],['uz','Özbekça'],['en','English'],['ja','日本語']];
const LIB = [
{ id:'glass', g:['action','fantasy'], ink:'#0B1626', hero:'glass',
  tl:['Стеклянный клинок','Şişa tiğ','The Glass Blade','硝子の刃'],
  ds:['Курьер Тимур везёт последний заказ на пустую крышу. Получатель заказа он сам, а в коробке лежит меч, который медленно превращает владельца в стекло.','Kuryer Temur oxirgi buyurtmani böm-böş tomga olib boradi. Qabul qiluvçi uning özi, qutida esa egasini asta-sekin şişaga aylantiradigan qiliç yotibdi.','Courier Timur takes his last order to an empty rooftop. The recipient is himself, and in the box lies a sword that slowly turns its owner to glass.','配達員ティムールの最後の荷物は、誰もいない屋上行き。受取人は自分自身。箱の中には、持ち主を少しずつガラスに変える剣が眠っていた。'],
  ch:[
   {n:['Последний заказ','Oxirgi buyurtma','The Last Order','最後の配達'],p:0,f:[
    ['g11a',[['c','tl',['Ташкент, 02:40. Последний заказ на сегодня.','Toşkent, 02:40. Bugungi oxirgi buyurtma.','Tashkent, 2:40 a.m. Last order of the night.','タシケント、深夜2時40分。今夜最後の配達。']]]],
    ['g11b',[['s','br',['Крыша. Без имени получателя. Ну конечно.','Tom. Qabul qiluvçining ismi yöq. Albatta-da.','A rooftop. No recipient name. Of course.','屋上。受取人の名前なし。だと思ったよ。']]],1.25],
    ['g11c',[['t','bl',['Коробка уже здесь?.. Тогда что везу я?','Quti allaqaçon şu yerdami?.. Unda men nima olib keldim?','The box is already here?.. Then what am I carrying?','箱がもうある？じゃあ、俺が運んできたのは？']]]],
    ['g12a',[['x','tl',['КРРРАК','QARS','KRRRAK','バキィッ']],['s','bl',['Небо... треснуло?!','Osmon... yorildimi?!','The sky... cracked?!','空が…割れた？！']]]],
    ['g12b',[]],
    ['g12c',[['v','tr',['Получатель: Тимур. Распишись.','Qabul qiluvçi: Temur. Imzo qöy.','Recipient: Timur. Sign here.','受取人、ティムール。サインを。']]]]]},
   {n:['Цена удара','Zarbaning narxi','The Price of a Strike','一撃の代償'],p:10,f:[
    ['g21a',[['x','bl',['ДЗАНГ','JARANG','SHIIING','キィィン']]]],
    ['g21b',[]],
    ['g21c',[['s','br',['Рука... она стекленеет?!','Qolim... şişaga aylanyaptimi?!','My arm... it’s turning to glass?!','腕が…ガラスに？！']]]],
    ['g22a',[['c','tl',['Ночная служба. Опоздали на минуту.','Tungi xizmat. Bir daqiqaga keçikişdi.','The Night Service. One minute too late.','夜間局。到着は、一分遅かった。']]]],
    ['g22b',[['s','br',['Четыре года мы искали этот клинок. А он выбрал курьера.','Bu tiğni tört yil qidirdik. U esa kuryerni tanladi.','Four years we hunted for that blade. And it chose a courier.','四年探した剣が、選んだのは配達員とはね。']]],1.25],
    ['g22c',[['s','bl',['Забирайте. Только распишитесь.','Olib keting. Faqat imzo qöying.','Take it. Just sign for it.','持ってってくれ。サインだけ頼む。']]]]]},
   {n:['Зал прежних владельцев','Avvalgi egalar zali','Hall of Former Owners','歴代の持ち主'],p:15,f:[
    ['g31a',[['c','tl',['Архив Ночной службы. Минус девятый этаж.','Tungi xizmat arxivi. Minus töqqizinçi qavat.','Night Service archive. Ninth floor below ground.','夜間局資料庫。地下九階。']]]],
    ['g31b',[['s','tr',['Это что... статуи?','Bu nima... haykallarmi?','Are those... statues?','これ…像、だよな？']]],1.25],
    ['g31c',[['s','br',['Это владельцы. Мой брат продержался год.','Bular egalari. Akam bir yil çidagan.','They’re the owners. My brother lasted a year.','持ち主たちよ。兄は一年もった。']]]],
    ['g32a',[['x','tl',['ВУУУ','VUUU','WEEOO','ウゥゥゥ']],['s','br',['Двенадцать трещин сразу. Такого не было никогда.','Birdaniga ön ikkita yoriq. Bunaqasi hali bölmagan.','Twelve cracks at once. That has never happened.','亀裂が十二、同時に。こんなの初めて。']]]],
    ['g32b',[['s','bl',['Сколько у меня времени?','Mençada qança vaqt bor?','How long have I got?','俺に残された時間は？']]]],
    ['g32c',[['s','tl',['Месяц. Может, меньше.','Bir oy. Balki kamroq.','A month. Maybe less.','一か月。もっと短いかも。']],['s','br',['Значит, доставлю быстро.','Demak, tez yetkazaman.','Then I’ll deliver fast.','なら、急ぎで届けるさ。']],['e','b',['Продолжение следует','Davomi bor','To be continued','つづく']]]]]}]},
{ id:'duke', g:['romance','fantasy'], ink:'#131A26', hero:'duke',
  tl:['Контракт с зимним герцогом','Qiş gersogi bilan şartnoma','Contract with the Winter Duke','冬の公爵との契約'],
  ds:['Аптекарша Элиана должна сорок тысяч. Герцог Севера гасит долг и просит взамен год быть его женой. И ни в коем случае не касаться его правой руки.','Dorişunos Eliananing qirq ming qarzi bor. Şimol gersogi qarzni tölaydi va evaziga bir yil xotini bölişni söraydi. Va öng qöliga aslo tegmaslikni.','Apothecary Eliana owes forty thousand. The Duke of the North clears the debt and asks for one year as his wife. And never to touch his right hand.','借金四万の薬師エリアナ。北の公爵は借金を肩代わりし、一年間の妻役を求めた。ただし、右手には決して触れないこと。'],
  ch:[
   {n:['Сорок тысяч','Qirq ming','Forty Thousand','四万の借金'],p:0,f:[
    ['d11a',[['c','tl',['Отец оставил мне аптеку. И сорок тысяч долга.','Otam menga dorixona qoldirdi. Va qirq ming qarz.','My father left me a shop. And a debt of forty thousand.','父が遺したのは、薬屋と四万の借金。']]]],
    ['d11b',[['s','br',['Герцог Севера выкупил мой долг?..','Şimol gersogi qarzimni sotib olibdimi?..','The Duke of the North bought my debt?..','北の公爵が、私の借金を買い取った？']]]],
    ['d11c',[['s','bl',['Карета подана, госпожа. Его светлость не любит ждать.','Karetangiz tayyor, xonim. Janobi oliylari kutişni yoqtirmaydilar.','Your carriage, my lady. His Grace dislikes waiting.','お迎えです、お嬢様。閣下はお待ちになるのがお嫌いで。']]]],
    ['d12a',[['s','tr',['Год в роли моей жены. И долга нет.','Bir yil xotinim rolida. Va qarz yöq.','One year as my wife. And the debt is gone.','一年、妻を演じろ。それで借金は消える。']]]],
    ['d12b',[]],
    ['d12c',[['s','tl',['А что случилось с предыдущей?','Avvalgisiga nima bölgan?','And what happened to the last one?','前の方は、どうなったの？']],['s','br',['Она тоже не стала читать седьмой пункт.','U ham yettinçi bandni öqimagan edi.','She didn’t read clause seven either.','彼女も、第七条を読まなかった。']]]]]},
   {n:['Правая перчатка','Öng qölqop','The Right Glove','右の手袋'],p:10,f:[
    ['d21a',[['s','tl',['Улыбайтесь. И не касайтесь правой руки.','Jilmaying. Va öng qölimga tegmang.','Smile. And do not touch my right hand.','笑って。右手には触れるな。']]]],
    ['d21b',[['s','bl',['Аптекарша? В платье герцогини?','Dorişunosmi? Gersoginya liboside-ya?','An apothecary? In a duchess’s gown?','薬屋の娘が、公爵夫人のドレスを？']]]],
    ['d21c',[['t','tr',['Холод... сквозь перчатку?','Sovuq... qölqop orqalimi?','Cold... through the glove?','冷たい…手袋ごしなのに？']]]],
    ['d22a',[['s','tr',['Уходите. Сейчас же.','Keting. Hoziroq.','Leave. Now.','行け。今すぐ。']]]],
    ['d22b',[['s','bl',['Я аптекарь, ваша светлость. Терпите.','Men dorişunosman, janobi oliylari. Çidang.','I’m an apothecary, Your Grace. Hold still.','私は薬師です、閣下。我慢して。']]]],
    ['d22c',[['s','br',['Тепло... Десять лет я не чувствовал тепла.','Iliq... Ön yildan beri iliqlikni his qilmaganman.','Warm... I haven’t felt warmth in ten years.','温かい…十年ぶりだ。']]]]]},
   {n:['Пункт седьмой','Yettinçi band','Clause Seven','第七条'],p:15,f:[
    ['d31a',[['c','tl',['Полночь. Контракт она дочитала только сейчас.','Yarim tun. Şartnomani u endigina oxirigaça öqidi.','Midnight. Only now did she read the contract to the end.','真夜中。契約書を、ようやく最後まで読んだ。']]]],
    ['d31b',[['v','br',['Пункт 7. Кто согреет герцога, примет его холод.','7-band. Gersogni isitgan uning sovuğini oladi.','Clause 7. Whoever warms the Duke takes his cold.','第七条。公爵を温めた者は、その冷気を引き受ける。']]]],
    ['d31c',[['t','tl',['Он знал. С самого начала.','U bilgan. Boşidanoq.','He knew. From the start.','彼は知っていた。最初から。']]],1.25],
    ['d32a',[['s','tl',['Вы знали!','Siz bilgansiz!','You knew!','知ってたのね！']],['s','br',['Знал. Поэтому договора больше нет.','Bilardim. Şuning uçun endi şartnoma yöq.','I did. That’s why there is no contract anymore.','ああ。だから、契約は終わりだ。']]]],
    ['d32b',[['x','bl',['ТРРРЫСЬ','TIRRR','RRRIP','ビリッ']]]],
    ['d32c',[['s','tl',['Поздно, муж мой. Теперь лечиться будем вдвоём.','Keç qoldingiz, erim. Endi birga davolanamiz.','Too late, husband. Now we get cured together.','手遅れよ、旦那様。治すなら、二人で。']],['e','b',['Продолжение следует','Davomi bor','To be continued','つづく']]],1.25]]}]},
{ id:'ash', g:['action','drama'], ink:'#1C100D', hero:'ash',
  tl:['Пепел тысячи мечей','Ming qiliç kuli','Ashes of a Thousand Swords','千剣の灰'],
  ds:['Школа Тысячи Мечей сгорела за одну ночь. Выжил Линь Шо, худший её ученик. Десять лет он хоронит чужие мечи и ни разу не вынул свой.','Ming Qiliç maktabi bir keçada yonib ketdi. Uning eng yomon şogirdi Lin Şo tirik qoldi. Ön yildan beri u birovlarning qiliçlarini kömadi, özinikini esa biror marta suğurmagan.','The School of a Thousand Swords burned in one night. Lin Sho, its worst student, survived. For ten years he has buried other people’s swords and never once drawn his own.','千剣門は一夜で燃え落ちた。生き残ったのは、一番の落ちこぼれ、リン・ショウ。十年間、他人の剣を弔い続け、自分の剣は一度も抜いていない。'],
  ch:[
   {n:['Худший ученик','Eng yomon şogird','The Worst Student','落ちこぼれ'],p:0,f:[
    ['a11a',[['c','tl',['Здесь стояла школа Тысячи Мечей.','Bu yerda Ming Qiliç maktabi bor edi.','Here stood the School of a Thousand Swords.','ここに、千剣門があった。']]]],
    ['a11b',[['t','br',['Девятьсот девяносто восьмой. Спи спокойно.','Töqqiz yuz töqson sakkizinçi. Tinç uxla.','Nine hundred ninety-eight. Rest easy.','九百九十八本目。安らかに。']]]],
    ['a11c',[]],
    ['a12a',[['x','tl',['ХА-ХА-ХА','XA-XA-XA','HA HA HA','ガハハハ']]]],
    ['a12b',[['s','bl',['Эй, бродяга! Меч на стол!','Hey, daydi! Qiliçni stolga qöy!','Hey, tramp! Sword on the table!','おい、流れ者！その剣を置いてけ！']]]],
    ['a12c',[['s','br',['Он не мой. Я его только несу.','U meniki emas. Men uni faqat olib yuribman.','It isn’t mine. I only carry it.','俺のじゃない。運んでいるだけだ。']]],1.25]]},
   {n:['Один вдох','Bir nafas','One Breath','一息'],p:10,f:[
    ['a21a',[['s','tr',['Тогда сниму с мёртвого!','Unda öligingdan olaman!','Then I’ll take it off your corpse!','なら、死体から剥いでやる！']]]],
    ['a21b',[['c','bl',['Вдох.','Nafas.','Breathe in.','吸って。']]]],
    ['a21c',[['x','br',['ВЖИХ','VIJJ','SHING','シュンッ']]]],
    ['a22a',[['c','tl',['Выдох.','Nafas çiqariş.','Breathe out.','吐く。']]]],
    ['a22b',[['v','br',['Он... даже не вынул меч...','U... qiliçini hatto suğurmadi...','He... didn’t even draw his sword...','剣を…抜いてすら、いない…']]],1.25],
    ['a22c',[['s','tl',['Этот приём! Но их школа сгорела!','Bu usul! Axir ularning maktabi yonib ketgan-ku!','That technique! But their school burned down!','その技は！あの門は燃えたはずじゃ！']]]]]},
   {n:['Та, что зажгла огонь','Olovni yoqqan ayol','She Who Lit the Fire','火を放った女'],p:15,f:[
    ['a31a',[['s','tr',['Хватит хоронить мечи, Линь Шо.','Qiliçlarni kömişni bas qil, Lin Şo.','Enough burying swords, Lin Sho.','剣の弔いはもうやめな、リン・ショウ。']]]],
    ['a31b',[['s','bl',['Ту ночь устроила я. Ты ведь догадался?','Öşa keçani men uyuştirganman. Tuşungandirsan?','That night was my doing. You guessed, didn’t you?','あの夜の火は、私よ。気づいてたんでしょ？']]],1.25],
    ['a31c',[['s','br',['В первый же день, сестра.','Birinçi kuniyoq, opa.','On the very first day, sister.','最初の日からな、姉弟子。']]]],
    ['a32a',[['s','tl',['Тогда почему не искал меня?','Unda nega meni qidirmading?','Then why didn’t you look for me?','なら、なぜ追ってこなかった？']]]],
    ['a32b',[['s','br',['Ждал, пока меч останется один. Девятьсот девяносто девятый твой.','Bitta qiliç qolişini kutdim. Töqqiz yuz töqson töqqizinçisi seniki.','I was waiting until one was left. Nine hundred ninety-nine is yours.','最後の一本になるのを待ってた。九百九十九本目は、お前のだ。']]]],
    ['a32c',[['x','tl',['ДЗЫНЬ','JARANG','CLANG','ガキィン']],['e','b',['Продолжение следует','Davomi bor','To be continued','つづく']]]]]}]},
];
const GEN = { action:['Экшен','Ekşen','Action','アクション'], fantasy:['Фэнтези','Fentezi','Fantasy','ファンタジー'], romance:['Романтика','Romantika','Romance','恋愛'], drama:['Драма','Drama','Drama','ドラマ'] };
const TX = {
 pick:['На каком языке читаем?','Qaysi tilda öqiymiz?','Which language do you read in?','何語で読む？'],
 pick2:['Реплики в манге сразу будут на нём. Поменять можно даже посреди главы.','Mangadagi gaplar darhol şu tilda çiqadi. Bob ortasida ham almaştirsa böladi.','The speech bubbles switch to it. You can change it mid-chapter.','ふきだしがその言語になります。途中でも変えられます。'],
 hello:['Я Мангошка. Выбирай язык','Men Mangoşkaman. Tilni tanla','I’m Mangoshka. Pick a language','マンゴーシュカよ。言語を選んで'],
 go:['Начать читать','Öqişni boşlaş','Start reading','読みはじめる'],
 home:['Главная','Boş sahifa','Home','ホーム'], search:['Поиск','Qidiruv','Search','さがす'], shelf:['Полка','Tokça','Shelf','本棚'], me:['Профиль','Profil','Profile','マイページ'],
 cont:['Продолжить','Davom etiş','Continue','つづきを読む'], read:['Читать','Öqiş','Read','読む'], again:['Читать заново','Qayta öqiş','Read again','もう一度読む'],
 closed:['Закрытый раздел','Yopiq bölim','Private section','限定公開'], fresh:['Все истории','Barça hikoyalar','All stories','すべての作品'], ch:['Глава','Bob','Chapter','第'], chs:['Главы','Boblar','Chapters','チャプター'],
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
