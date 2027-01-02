/* Порядок языков: [ru, uz, en]. Кадр: [картинка, реплики, пропорция]. Реплика: [вид, место, текст].
   Вид: s речь, t мысль, v голос, c рамка, x звук, e конец. Место: t/b верх/низ кадра + l/r */
const LANGS = [['ru','Русский'],['uz','Özbekça'],['en','English']];
const LIB = [
{ id:'glass', g:['action','fantasy'], ink:'#0B1626', hero:'glass',
  tl:['Стеклянный клинок','Şişa tiğ','The Glass Blade'],
  ds:['Курьер Тимур везёт последний заказ на пустую крышу. Получатель заказа он сам, а в коробке лежит меч, который медленно превращает владельца в стекло.','Kuryer Temur oxirgi buyurtmani böm-böş tomga olib boradi. Qabul qiluvçi uning özi, qutida esa egasini asta-sekin şişaga aylantiradigan qiliç yotibdi.','Courier Timur takes his last order to an empty rooftop. The recipient is himself, and in the box lies a sword that slowly turns its owner to glass.'],
  ch:[
   {n:['Последний заказ','Oxirgi buyurtma','The Last Order'],p:0,f:[
    ['g11a',[['c','tl',['Ташкент, 02:40. Последний заказ на сегодня.','Toşkent, 02:40. Bugungi oxirgi buyurtma.','Tashkent, 2:40 a.m. Last order of the night.']]]],
    ['g11b',[['s','br',['Крыша. Без имени получателя. Ну конечно.','Tom. Qabul qiluvçining ismi yöq. Albatta-da.','A rooftop. No recipient name. Of course.']]],1.25],
    ['g11c',[['t','bl',['Коробка уже здесь?.. Тогда что везу я?','Quti allaqaçon şu yerdami?.. Unda men nima olib keldim?','The box is already here?.. Then what am I carrying?']]]],
    ['g12a',[['x','tl',['КРРРАК','QARS','KRRRAK']],['s','bl',['Небо... треснуло?!','Osmon... yorildimi?!','The sky... cracked?!']]]],
    ['g12b',[]],
    ['g12c',[['v','tr',['Получатель: Тимур. Распишись.','Qabul qiluvçi: Temur. Imzo qöy.','Recipient: Timur. Sign here.']]]]]},
   {n:['Цена удара','Zarbaning narxi','The Price of a Strike'],p:10,f:[
    ['g21a',[['x','bl',['ДЗАНГ','JARANG','SHIIING']]]],
    ['g21b',[]],
    ['g21c',[['s','br',['Рука... она стекленеет?!','Qolim... şişaga aylanyaptimi?!','My arm... it’s turning to glass?!']]]],
    ['g22a',[['c','tl',['Ночная служба. Опоздали на минуту.','Tungi xizmat. Bir daqiqaga keçikişdi.','The Night Service. One minute too late.']]]],
    ['g22b',[['s','br',['Четыре года мы искали этот клинок. А он выбрал курьера.','Bu tiğni tört yil qidirdik. U esa kuryerni tanladi.','Four years we hunted for that blade. And it chose a courier.']]],1.25],
    ['g22c',[['s','bl',['Забирайте. Только распишитесь.','Olib keting. Faqat imzo qöying.','Take it. Just sign for it.']]]]]},
   {n:['Зал прежних владельцев','Avvalgi egalar zali','Hall of Former Owners'],p:15,f:[
    ['g31a',[['c','tl',['Архив Ночной службы. Минус девятый этаж.','Tungi xizmat arxivi. Minus töqqizinçi qavat.','Night Service archive. Ninth floor below ground.']]]],
    ['g31b',[['s','tr',['Это что... статуи?','Bu nima... haykallarmi?','Are those... statues?']]],1.25],
    ['g31c',[['s','br',['Это владельцы. Мой брат продержался год.','Bular egalari. Akam bir yil çidagan.','They’re the owners. My brother lasted a year.']]]],
    ['g32a',[['x','tl',['ВУУУ','VUUU','WEEOO']],['s','br',['Двенадцать трещин сразу. Такого не было никогда.','Birdaniga ön ikkita yoriq. Bunaqasi hali bölmagan.','Twelve cracks at once. That has never happened.']]]],
    ['g32b',[['s','bl',['Сколько у меня времени?','Mençada qança vaqt bor?','How long have I got?']]]],
    ['g32c',[['s','tl',['Месяц. Может, меньше.','Bir oy. Balki kamroq.','A month. Maybe less.']],['s','br',['Значит, доставлю быстро.','Demak, tez yetkazaman.','Then I’ll deliver fast.']],['e','b',['Продолжение следует','Davomi bor','To be continued']]]]]}]},
{ id:'duke', g:['romance','fantasy'], ink:'#131A26', hero:'duke',
  tl:['Контракт с зимним герцогом','Qiş gersogi bilan şartnoma','Contract with the Winter Duke'],
  ds:['Аптекарша Элиана должна сорок тысяч. Герцог Севера гасит долг и просит взамен год быть его женой. И ни в коем случае не касаться его правой руки.','Dorişunos Eliananing qirq ming qarzi bor. Şimol gersogi qarzni tölaydi va evaziga bir yil xotini bölişni söraydi. Va öng qöliga aslo tegmaslikni.','Apothecary Eliana owes forty thousand. The Duke of the North clears the debt and asks for one year as his wife. And never to touch his right hand.'],
  ch:[
   {n:['Сорок тысяч','Qirq ming','Forty Thousand'],p:0,f:[
    ['d11a',[['c','tl',['Отец оставил мне аптеку. И сорок тысяч долга.','Otam menga dorixona qoldirdi. Va qirq ming qarz.','My father left me a shop. And a debt of forty thousand.']]]],
    ['d11b',[['s','br',['Герцог Севера выкупил мой долг?..','Şimol gersogi qarzimni sotib olibdimi?..','The Duke of the North bought my debt?..']]]],
    ['d11c',[['s','bl',['Карета подана, госпожа. Его светлость не любит ждать.','Karetangiz tayyor, xonim. Janobi oliylari kutişni yoqtirmaydilar.','Your carriage, my lady. His Grace dislikes waiting.']]]],
    ['d12a',[['s','tr',['Год в роли моей жены. И долга нет.','Bir yil xotinim rolida. Va qarz yöq.','One year as my wife. And the debt is gone.']]]],
    ['d12b',[]],
    ['d12c',[['s','tl',['А что случилось с предыдущей?','Avvalgisiga nima bölgan?','And what happened to the last one?']],['s','br',['Она тоже не стала читать седьмой пункт.','U ham yettinçi bandni öqimagan edi.','She didn’t read clause seven either.']]]]]},
   {n:['Правая перчатка','Öng qölqop','The Right Glove'],p:10,f:[
    ['d21a',[['s','tl',['Улыбайтесь. И не касайтесь правой руки.','Jilmaying. Va öng qölimga tegmang.','Smile. And do not touch my right hand.']]]],
    ['d21b',[['s','bl',['Аптекарша? В платье герцогини?','Dorişunosmi? Gersoginya liboside-ya?','An apothecary? In a duchess’s gown?']]]],
    ['d21c',[['t','tr',['Холод... сквозь перчатку?','Sovuq... qölqop orqalimi?','Cold... through the glove?']]]],
    ['d22a',[['s','tr',['Уходите. Сейчас же.','Keting. Hoziroq.','Leave. Now.']]]],
    ['d22b',[['s','bl',['Я аптекарь, ваша светлость. Терпите.','Men dorişunosman, janobi oliylari. Çidang.','I’m an apothecary, Your Grace. Hold still.']]]],
    ['d22c',[['s','br',['Тепло... Десять лет я не чувствовал тепла.','Iliq... Ön yildan beri iliqlikni his qilmaganman.','Warm... I haven’t felt warmth in ten years.']]]]]},
   {n:['Пункт седьмой','Yettinçi band','Clause Seven'],p:15,f:[
    ['d31a',[['c','tl',['Полночь. Контракт она дочитала только сейчас.','Yarim tun. Şartnomani u endigina oxirigaça öqidi.','Midnight. Only now did she read the contract to the end.']]]],
    ['d31b',[['v','br',['Пункт 7. Кто согреет герцога, примет его холод.','7-band. Gersogni isitgan uning sovuğini oladi.','Clause 7. Whoever warms the Duke takes his cold.']]]],
    ['d31c',[['t','tl',['Он знал. С самого начала.','U bilgan. Boşidanoq.','He knew. From the start.']]],1.25],
    ['d32a',[['s','tl',['Вы знали!','Siz bilgansiz!','You knew!']],['s','br',['Знал. Поэтому договора больше нет.','Bilardim. Şuning uçun endi şartnoma yöq.','I did. That’s why there is no contract anymore.']]]],
    ['d32b',[['x','bl',['ТРРРЫСЬ','TIRRR','RRRIP']]]],
    ['d32c',[['s','tl',['Поздно, муж мой. Теперь лечиться будем вдвоём.','Keç qoldingiz, erim. Endi birga davolanamiz.','Too late, husband. Now we get cured together.']],['e','b',['Продолжение следует','Davomi bor','To be continued']]],1.25]]}]},
{ id:'ash', g:['action','drama'], ink:'#1C100D', hero:'ash',
  tl:['Пепел тысячи мечей','Ming qiliç kuli','Ashes of a Thousand Swords'],
  ds:['Школа Тысячи Мечей сгорела за одну ночь. Выжил Линь Шо, худший её ученик. Десять лет он хоронит чужие мечи и ни разу не вынул свой.','Ming Qiliç maktabi bir keçada yonib ketdi. Uning eng yomon şogirdi Lin Şo tirik qoldi. Ön yildan beri u birovlarning qiliçlarini kömadi, özinikini esa biror marta suğurmagan.','The School of a Thousand Swords burned in one night. Lin Sho, its worst student, survived. For ten years he has buried other people’s swords and never once drawn his own.'],
  ch:[
   {n:['Худший ученик','Eng yomon şogird','The Worst Student'],p:0,f:[
    ['a11a',[['c','tl',['Здесь стояла школа Тысячи Мечей.','Bu yerda Ming Qiliç maktabi bor edi.','Here stood the School of a Thousand Swords.']]]],
    ['a11b',[['t','br',['Девятьсот девяносто восьмой. Спи спокойно.','Töqqiz yuz töqson sakkizinçi. Tinç uxla.','Nine hundred ninety-eight. Rest easy.']]]],
    ['a11c',[]],
    ['a12a',[['x','tl',['ХА-ХА-ХА','XA-XA-XA','HA HA HA']]]],
    ['a12b',[['s','bl',['Эй, бродяга! Меч на стол!','Hey, daydi! Qiliçni stolga qöy!','Hey, tramp! Sword on the table!']]]],
    ['a12c',[['s','br',['Он не мой. Я его только несу.','U meniki emas. Men uni faqat olib yuribman.','It isn’t mine. I only carry it.']]],1.25]]},
   {n:['Один вдох','Bir nafas','One Breath'],p:10,f:[
    ['a21a',[['s','tr',['Тогда сниму с мёртвого!','Unda öligingdan olaman!','Then I’ll take it off your corpse!']]]],
    ['a21b',[['c','bl',['Вдох.','Nafas.','Breathe in.']]]],
    ['a21c',[['x','br',['ВЖИХ','VIJJ','SHING']]]],
    ['a22a',[['c','tl',['Выдох.','Nafas çiqariş.','Breathe out.']]]],
    ['a22b',[['v','br',['Он... даже не вынул меч...','U... qiliçini hatto suğurmadi...','He... didn’t even draw his sword...']]],1.25],
    ['a22c',[['s','tl',['Этот приём! Но их школа сгорела!','Bu usul! Axir ularning maktabi yonib ketgan-ku!','That technique! But their school burned down!']]]]]},
   {n:['Та, что зажгла огонь','Olovni yoqqan ayol','She Who Lit the Fire'],p:15,f:[
    ['a31a',[['s','tr',['Хватит хоронить мечи, Линь Шо.','Qiliçlarni kömişni bas qil, Lin Şo.','Enough burying swords, Lin Sho.']]]],
    ['a31b',[['s','bl',['Ту ночь устроила я. Ты ведь догадался?','Öşa keçani men uyuştirganman. Tuşungandirsan?','That night was my doing. You guessed, didn’t you?']]],1.25],
    ['a31c',[['s','br',['В первый же день, сестра.','Birinçi kuniyoq, opa.','On the very first day, sister.']]]],
    ['a32a',[['s','tl',['Тогда почему не искал меня?','Unda nega meni qidirmading?','Then why didn’t you look for me?']]]],
    ['a32b',[['s','br',['Ждал, пока меч останется один. Девятьсот девяносто девятый твой.','Bitta qiliç qolişini kutdim. Töqqiz yuz töqson töqqizinçisi seniki.','I was waiting until one was left. Nine hundred ninety-nine is yours.']]]],
    ['a32c',[['x','tl',['ДЗЫНЬ','JARANG','CLANG']],['e','b',['Продолжение следует','Davomi bor','To be continued']]]]]}]},
];
const GEN = { action:['Экшен','Ekşen','Action'], fantasy:['Фэнтези','Fentezi','Fantasy'], romance:['Романтика','Romantika','Romance'], drama:['Драма','Drama','Drama'] };
const TX = {
 pick:['На каком языке читаем?','Qaysi tilda öqiymiz?','Which language do you read in?'],
 pick2:['Реплики в манге сразу будут на нём. Поменять можно даже посреди главы.','Mangadagi gaplar darhol şu tilda çiqadi. Bob ortasida ham almaştirsa böladi.','The speech bubbles switch to it. You can change it mid-chapter.'],
 hello:['Я Мангошка. Выбирай язык','Men Mangoşkaman. Tilni tanla','I’m Mangoshka. Pick a language'],
 go:['Начать читать','Öqişni boşlaş','Start reading'],
 home:['Главная','Boş sahifa','Home'], search:['Поиск','Qidiruv','Search'], shelf:['Полка','Tokça','Shelf'], me:['Профиль','Profil','Profile'],
 cont:['Продолжить','Davom etiş','Continue'], read:['Читать','Öqiş','Read'], again:['Читать заново','Qayta öqiş','Read again'],
 closed:['Закрытый раздел','Yopiq bölim','Private section'], fresh:['Все истории','Barça hikoyalar','All stories'], ch:['Глава','Bob','Chapter'], chs:['Главы','Boblar','Chapters'],
 free:['бесплатно','bepul','free'], opened:['открыта','oçilgan','unlocked'], readd:['прочитана','öqilgan','read'],
 inLang:['Язык чтения','Öqiş tili','Reading language'], ph:['Название или жанр','Nomi yoki janri','Title or genre'], all:['Все','Hammasi','All'],
 none:['Ничего не нашлось','Heç narsa topilmadi','Nothing found'], none2:['Попробуй другое слово или сбрось жанр.','Boşqa söz yozing yoki janrni bekor qiling.','Try another word or clear the genre.'], reset:['Сбросить','Tozalaş','Reset'],
 empty:['Полка пока пустая','Tokça hozirça böş','Your shelf is empty'], empty2:['Нажми на закладку на странице истории, и она появится здесь.','Hikoya sahifasida xatçöpni bosing, u şu yerda paydo böladi.','Tap the bookmark on a story and it will show up here.'], find:['Выбрать историю','Hikoya tanlaş','Find a story'],
 saved:['Добавлено на полку','Tokçaga qöşildi','Added to shelf'], unsaved:['Убрано с полки','Tokçadan olib taşlandi','Removed from shelf'],
 pay1:['Открыть главу','Bobni oçiş','Unlock chapter'], payBtn:['Открыть за','Oçiş:','Unlock for'], bal:['Баланс','Balans','Balance'],
 demo:['Демо: настоящие звёзды не списываются.','Demo: haqiqiy yulduzlar yeçilmaydi.','Demo: no real Stars are charged.'], lack:['Не хватает','Yetişmaydi','You need'],
 paid:['Глава открыта','Bob oçildi','Chapter unlocked'], topup:['Пополнить','Töldiriş','Top up'], topT:['Пополнить звёзды','Yulduzlarni töldiriş','Top up Stars'], inv25:['Позвать друга и получить 25','Döstni taklif qilib, 25 ta oliş','Invite a friend, get 25'],
 inv:['Позови друга','Döstingni çaqir','Invite a friend'], inv2:['Друг заходит по твоей ссылке, ты получаешь 25 демо-звёзд.','Döstingiz havolangiz orqali kiradi, siz 25 demo yulduz olasiz.','A friend joins with your link, you get 25 demo Stars.'], send:['Отправить другу','Döstga yuboriş','Send to a friend'], copy:['Скопировать ссылку','Havoladan nusxa','Copy link'], copied:['Ссылка скопирована','Havola nusxalandi','Link copied'], friends:['Друзей пришло','Kelgan döstlar','Friends joined'],
 invMsg:['Читаю мангу прямо в Telegram, переводы сразу на 3 языках. Заходи:','Mangani Telegramning özida öqiyapman, 3 tilda tarjimasi bor. Kir:','I’m reading manga right inside Telegram, in 3 languages. Join me:'],
 uiL:['Язык приложения','Ilova tili','App language'], theme:['Тема','Mavzu','Theme'], auto:['Как в Telegram','Telegramdagidek','Match Telegram'], light:['Светлая','Yoruğ','Light'], dark:['Тёмная','Qoronği','Dark'],
 nch:['Глав прочитано','Öqilgan boblar','Chapters read'], guest:['Читатель','Öquvçi','Reader'],
 set:['Настройки чтения','Öqiş sozlamalari','Reading settings'], mode:['Режим','Rejim','Mode'], strip:['Лента','Lenta','Scroll'], pages:['Страницы','Sahifalar','Pages'], size:['Размер реплик','Gaplar ölçami','Text size'], bg:['Фон','Fon','Background'], bri:['Яркость','Yorqinlik','Brightness'], spd:['Автопрокрутка','Avtomatik aylantiriş','Auto-scroll'],
 next:['Дальше','Keyingisi','Next'], fin:['Конец истории','Hikoya tamom','End of story'], more:['Читай следующую','Keyingi hikoyani öqing','Read this next'], toT:['К списку глав','Boblar röyxatiga','All chapters'], share:['Поделиться','Ulaşiş','Share'],
 hint:['Нажми на экран, чтобы показать кнопки','Tugmalarni körsatiş uçun ekranni bosing','Tap the screen to show controls'], prog:['прочитано','öqildi','read'], close:['Закрыть','Yopiş','Close'], back:['Назад','Orqaga','Back'], star:['звёзд','yulduz','Stars'],
};
if (typeof module !== 'undefined') module.exports = { LIB, LANGS, TX };
