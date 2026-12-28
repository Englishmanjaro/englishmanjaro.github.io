// Levels, topics and lessons for «Englishmanjaro».
// hours: Cambridge English guided learning hours, cumulative from zero (A1 — commonly cited estimate).
// lab: where the camp's label sits on the map, so it never crosses the trail.
// Topic with `rule` has a full lesson; `q` items: {p, o, a, w} — choice, {p, gap, w} — type the answer.

const LEVELS = [
 {id:'a1',lab:[52,-40,'start'],code:'A1',band:'a',camp:'Подножие',name:'Начальный',en:'Beginner',hours:[90,100],x:180,y:505,
  cando:'Понимаю и использую простые фразы о себе и повседневных вещах, могу представиться и задать простые вопросы.',
  vocab:['Я и моя семья','Числа, время, даты','Дом и комната','Еда и напитки','Распорядок дня','Цвета и одежда','Город и магазины','Хобби и свободное время'],
  topics:[
   {id:'a1-be',t:'To be',d:'am / is / are: утверждение, отрицание, вопрос'},
   {id:'a1-ps',t:'Present Simple',d:'Факты, привычки, расписания'},
   {id:'a1-have',t:'Have got',d:'Обладание: I have got a brother'},
   {id:'a1-there',t:'There is / There are',d:'Что где находится'},
   {id:'a1-a',t:'Indefinite article a / an',d:'Какой-то, один из многих: a book, an apple, I’m a teacher'},
   {id:'a1-the',t:'Definite article the',d:'Тот самый, понятно какой: the sun, the best, close the door'},
   {id:'a1-plural',t:'Plural nouns',d:'Множественное число, исключения: men, children'},
   {id:'a1-poss',t:'Possessives',d:'my / your… и притяжательный ’s'},
   {id:'a1-can',t:'Can (ability)',d:'Умения: I can swim'},
   {id:'a1-imp',t:'Imperatives',d:'Просьбы и инструкции: Open the door'},
   {id:'a1-this',t:'This / that / these / those',d:'Указательные местоимения'},
   {id:'a1-prep',t:'Prepositions of place',d:'in, on, under, next to, between'},
   {id:'a1-qw',t:'Question words',d:'what, where, when, who, why, how'}
  ]},
 {id:'a2',lab:[42,0,'start'],code:'A2',band:'a',camp:'Альпийские луга',name:'Ниже среднего',en:'Pre-Intermediate',hours:[180,200],x:560,y:455,
  cando:'Общаюсь в простых бытовых ситуациях, рассказываю о прошлом опыте, планах и своём окружении.',
  vocab:['Покупки и цены','Путешествия и транспорт','Погода и времена года','Здоровье и тело','Работа и профессии','Учёба и школа','Праздники и события','Внешность и характер'],
  topics:[
   {id:'a2-pc',t:'Present Continuous',d:'Действие сейчас и временные ситуации'},
   {id:'a2-past',t:'Past Simple',d:'Правильные и неправильные глаголы, did / didn’t'},
   {id:'a2-pastc',t:'Past Continuous',d:'Процесс в прошлом: I was reading when…'},
   {id:'a2-goingto',t:'Going to',d:'Планы и намерения'},
   {id:'a2-will',t:'Will (predictions)',d:'Прогнозы и спонтанные решения'},
   {id:'a2-ppintro',t:'Present Perfect: intro',d:'Опыт: ever / never'},
   {id:'a2-comp',t:'Comparatives & superlatives',d:'bigger, the biggest, more interesting'},
   {id:'a2-count',t:'Countable / uncountable',d:'some / any, much / many, a lot of'},
   {id:'a2-freq',t:'Adverbs of frequency',d:'always, usually, sometimes, never'},
   {id:'a2-must',t:'Have to / must',d:'Необходимость и правила'},
   {id:'a2-objpr',t:'Object pronouns',d:'me, him, her, us, them'},
   {id:'a2-preptime',t:'Prepositions of time',d:'in, on, at с датами и временем'}
  ]},
 {id:'b1',lab:[-42,0,'end'],code:'B1',band:'b',camp:'Каменная гряда',name:'Средний',en:'Intermediate',hours:[350,400],x:300,y:385,
  cando:'Справляюсь с большинством ситуаций в поездке, рассказываю о событиях, опыте, мечтах, объясняю своё мнение.',
  vocab:['Путешествия и отдых','Работа и карьера','Образование','Здоровье и спорт','Технологии и интернет','Природа и экология','Чувства и отношения','Кино, музыка, развлечения','Базовые фразовые глаголы','Словообразование: -ful, -less, un-, -ment'],
  topics:[
   {id:'b1-ppps',t:'Present Perfect vs Past Simple',d:'Опыт и результат против законченного прошлого',
    rule:`<p><b>Past Simple</b> и <b>Present Perfect</b> оба говорят о прошлом, а по-русски переводятся одинаково: «я видел», «я потерял». Разница в том, <b>что для нас важно</b>: момент в прошлом (Past Simple) или связь с настоящим — опыт, результат, незаконченный период (Present Perfect).</p>
<h5>Формы</h5>
<div class="tbl"><table><tr><th></th><th>Past Simple</th><th>Present Perfect</th></tr>
<tr><td>+</td><td><i>I <b>saw</b> it.</i></td><td><i>I / you / we / they <b>have seen</b> it. He / she / it <b>has seen</b> it.</i></td></tr>
<tr><td>−</td><td><i>I <b>didn’t see</b> it.</i></td><td><i>I <b>haven’t seen</b> it. She <b>hasn’t seen</b> it.</i></td></tr>
<tr><td>?</td><td><i><b>Did</b> you <b>see</b> it?</i></td><td><i><b>Have</b> you <b>seen</b> it? <b>Has</b> she <b>seen</b> it?</i></td></tr></table></div>
<h5>Past Simple — когда</h5>
<ul>
<li>назван или понятен <b>момент в прошлом</b>: <i>I <b>lost</b> my keys yesterday. We <b>met</b> in 2019.</i></li>
<li>вопросы <b>When…? What time…?</b>: <i>When <b>did</b> you <b>arrive</b>?</i></li>
<li>рассказ о событиях по порядку: <i>I <b>got up</b>, <b>had</b> breakfast and <b>left</b>.</i></li>
<li>период закончился: <i>I <b>worked</b> there for five years</i> (сейчас уже не работаю).</li>
</ul>
<h5>Present Perfect — когда</h5>
<ul>
<li><b>опыт</b> за жизнь, без «когда»: <i>Have you ever <b>been</b> to Japan? I’ve never <b>tried</b> sushi.</i></li>
<li><b>результат</b> виден сейчас: <i>I’ve <b>lost</b> my keys</i> (и не могу войти).</li>
<li><b>новость</b>: <i>They’ve just <b>arrived</b>.</i></li>
<li>период <b>ещё идёт</b>: <i>I’ve <b>drunk</b> three coffees today.</i></li>
<li>с <b>for / since</b> о том, что длится до сих пор: <i>I’ve <b>known</b> him for ten years.</i></li>
</ul>
<p><i>She’s <b>been</b> to Paris</i> — была и вернулась; <i>She’s <b>gone</b> to Paris</i> — уехала и сейчас там.</p>
<h5>Слова-подсказки</h5>
<div class="tbl"><table><tr><th>Past Simple</th><th>Present Perfect</th></tr>
<tr><td><i>yesterday, last week, in 2019, two days ago, when…?</i></td><td><i>ever, never, already, just, yet, so far, today, this week, recently, for, since</i></td></tr></table></div>
<p>Разговор часто начинается с опыта (Present Perfect), а подробности идут в Past Simple: <i>Have you ever been to Rome? — Yes, I <b>went</b> there last year.</i></p>
<div class="note"><p><b>Главная ошибка:</b> <s>I have seen him yesterday.</s> Если назван момент в прошлом (<i>yesterday, ago, in 2019</i>), Present Perfect невозможен: <i>I <b>saw</b> him yesterday.</i> Так же <s>When have you arrived?</s> → <i>When <b>did</b> you <b>arrive</b>?</i></p></div>`,
    ex:[['I lost my keys yesterday.','Потеряла вчера: факт в прошлом.'],['I’ve lost my keys, so I can’t get in.','Результат важен сейчас.'],['Have you ever been to Japan? — Yes, I went there in 2018.','Вопрос об опыте, затем конкретный момент.'],['She’s gone to Paris. She’ll be back on Monday.','Уехала и сейчас там: gone, а не been.'],['I worked in a bank for five years, but now I’m a teacher.','Период закончился — Past Simple.']],
    q:[
     {p:'I ___ this film. Let’s watch something else.',o:['saw','have seen','was seeing'],a:1,w:'Важен опыт сейчас (видела, поэтому не хочу), время не указано.'},
     {p:'She ___ to London three years ago.',o:['went','has gone','has been'],a:0,w:'<i>Three years ago</i> — конкретный момент в прошлом.'},
     {p:'___ your homework yet?',o:['Did you finish','Have you finished','Were you finishing'],a:1,w:'<i>Yet</i> — маркер Present Perfect.'},
     {p:'We ___ here since 2015.',o:['lived','have lived','are living'],a:1,w:'<i>Since</i> + период, который длится до сих пор.'},
     {p:'When ___ your new job?',o:['did you start','have you started'],a:0,w:'Вопрос <i>When</i> спрашивает о моменте, поэтому Past Simple.'},
     {p:'My brother isn’t here. He ___ to the shop.',o:['has gone','has been','is gone'],a:0,w:'Ушёл и ещё не вернулся — <i>has gone</i>. <i>Has been</i> значило бы «сходил и вернулся».'}
    ]},
   {id:'b1-ppc',t:'Present Perfect Continuous',d:'Как долго длится: I’ve been waiting for an hour',
    rule:`<p><b>Present Perfect Continuous</b> — действие началось в прошлом и <b>продолжается до сих пор</b> или только что закончилось, и видны его следы. В центре внимания <b>процесс и длительность</b>: как долго это идёт. По-русски часто переводим настоящим временем: «Я жду уже час».</p>
<h5>Когда используем</h5>
<ul>
<li>действие длится до сих пор: <i>I’ve <b>been waiting</b> for an hour.</i> — Я жду уже час.</li>
<li>действие только что закончилось, видны следы: <i>Your eyes are red. Have you <b>been crying</b>?</i></li>
<li>то, что происходит в последнее время: <i>I’ve <b>been sleeping</b> badly lately.</i></li>
</ul>
<h5>Утверждение</h5>
<span class="formula">have / has been + V-ing</span>
<div class="tbl"><table><tr><th>Кто</th><th>Полная форма</th><th>Сокращение</th></tr>
<tr><td>I</td><td><i>I have been working</i></td><td><i>I’ve been working</i></td></tr>
<tr><td>you</td><td><i>you have been working</i></td><td><i>you’ve been working</i></td></tr>
<tr><td>he</td><td><i>he <b>has</b> been working</i></td><td><i>he’s been working</i></td></tr>
<tr><td>she</td><td><i>she <b>has</b> been working</i></td><td><i>she’s been working</i></td></tr>
<tr><td>it</td><td><i>it <b>has</b> been raining</i></td><td><i>it’s been raining</i></td></tr>
<tr><td>we</td><td><i>we have been working</i></td><td><i>we’ve been working</i></td></tr>
<tr><td>they</td><td><i>they have been working</i></td><td><i>they’ve been working</i></td></tr></table></div>
<h5>Отрицание и вопрос</h5>
<span class="formula">haven’t / hasn’t been + V-ing · Have / Has + кто + been + V-ing?</span>
<p><i>She <b>hasn’t been feeling</b> well. <b>How long have</b> you <b>been learning</b> English?</i></p>
<h5>Краткие ответы</h5>
<div class="tbl"><table><tr><th>Вопрос</th><th>Да</th><th>Нет</th></tr>
<tr><td><i>Have I been…?</i></td><td><i>Yes, you have.</i></td><td><i>No, you haven’t.</i></td></tr>
<tr><td><i>Have you been…?</i></td><td><i>Yes, I have.</i></td><td><i>No, I haven’t.</i></td></tr>
<tr><td><i>Has he been…?</i></td><td><i>Yes, he has.</i></td><td><i>No, he hasn’t.</i></td></tr>
<tr><td><i>Has she been…?</i></td><td><i>Yes, she has.</i></td><td><i>No, she hasn’t.</i></td></tr>
<tr><td><i>Has it been…?</i></td><td><i>Yes, it has.</i></td><td><i>No, it hasn’t.</i></td></tr>
<tr><td><i>Have we been…?</i></td><td><i>Yes, we have.</i></td><td><i>No, we haven’t.</i></td></tr>
<tr><td><i>Have they been…?</i></td><td><i>Yes, they have.</i></td><td><i>No, they haven’t.</i></td></tr></table></div>
<h5>Слова-подсказки</h5>
<p><i>for</i> + период (<i>for two hours, for a week</i>), <i>since</i> + начало (<i>since Monday, since 2020</i>), <i>how long, all day, lately, recently</i>.</p>
<h5>Continuous или простой Present Perfect?</h5>
<ul>
<li><b>процесс, сколько времени</b> — Continuous: <i>I’ve been reading this book for a week.</i> <b>Результат, сколько сделано</b> — Present Perfect: <i>I’ve read 100 pages.</i></li>
<li><b>глаголы состояния</b> (<i>know, like, want, believe, understand, have</i> в значении «иметь») в Continuous не ставим: <s>I’ve been knowing him</s> → <i>I’ve known him for years.</i></li>
</ul>
<div class="note"><p><b>Не переводите дословно.</b> «Я живу здесь пять лет» — это не <s>I live here for five years</s>, а <i>I’ve <b>been living</b> here for five years</i>. Если действие идёт до сих пор и есть <i>for / since</i>, нужна форма Perfect.</p></div>`,
    ex:[['I’ve been waiting for an hour!','Жду уже час и всё ещё жду.'],['She’s been learning English since 2020.','Учит с 2020 года до сих пор.'],['Why are you so hot? — I’ve been running.','Только что закончила, видны следы.'],['I’ve been reading this book for a week, and I’ve read only 50 pages.','Процесс — Continuous, результат — Present Perfect.'],['How long have you been living here? — Since 2018.','Вопрос о длительности.']],
    q:[
     {p:'How long ___ you ___ here?',o:['have … been working','did … work','are … working'],a:0,w:'<i>How long</i> + действие, которое длится до сих пор.'},
     {p:'It ___ all day. The streets are wet.',o:['has been raining','rained','is raining'],a:0,w:'Длительность + видимый результат.'},
     {p:'I ___ her for ten years.',o:['have known','have been knowing','know'],a:0,w:'<i>Know</i> — глагол состояния, поэтому просто Present Perfect.'},
     {p:'They ___ (play) tennis since 10 o’clock.',gap:['have been playing','’ve been playing',"'ve been playing"],w:'have been + V-ing.'},
     {p:'I’ve ___ three emails this morning.',o:['written','been writing','wrote'],a:0,w:'Сказано, сколько сделано (три письма), — это результат, простой Present Perfect.'},
     {p:'Has she been working here long? — No, she ___.',o:['hasn’t','haven’t','doesn’t'],a:0,w:'Вопрос с <i>has</i> — краткий ответ <i>No, she hasn’t.</i>'}
    ]},
   {id:'b1-future',t:'Future forms',d:'will / going to / Present Continuous для будущего',
    rule:`<p>В английском нет одного «будущего времени», как в русском. Форму выбираем по тому, <b>что именно</b> мы говорим о будущем: решили только что, планируем заранее, уже договорились или видим признаки.</p>
<h5>Сравнение форм</h5>
<div class="tbl"><table><tr><th>Форма</th><th>Значение</th><th>Пример</th></tr>
<tr><td><b>will</b> + V</td><td>решение в момент речи; обещание, предложение помощи; прогноз-мнение; факт о будущем</td><td><i>I’ll get you some water. I think it’ll be cold tomorrow. I’ll be 30 next year.</i></td></tr>
<tr><td><b>be going to</b> + V</td><td>план, намерение (решили заранее); прогноз по видимым признакам</td><td><i>I’m going to learn Spanish. Look at the clouds — it’s going to rain.</i></td></tr>
<tr><td><b>Present Continuous</b></td><td>договорённость: есть время, место, билеты, запись</td><td><i>We’re meeting Anna at 7. I’m flying to Rome on Friday.</i></td></tr>
<tr><td><b>Present Simple</b></td><td>расписание, программа</td><td><i>The train leaves at 6. The film starts at 8.</i></td></tr></table></div>
<h5>Формы will</h5>
<span class="formula">will + V · won’t + V · Will + кто + V?</span>
<p><i>Will</i> одинаково для всех лиц и сокращается: <i>I’ll, she’ll, they’ll</i>. Отрицание — <i>won’t</i> (= will not): <i>I won’t tell anyone.</i> Предложить помощь можно и так: <i>Shall I open the window?</i></p>
<h5>Формы going to</h5>
<span class="formula">am / is / are going to + V</span>
<p><i>I’m going to…, She isn’t going to…, Are you going to…?</i> Вместо <i>going to go</i> обычно говорят просто <i>I’m going to the cinema tonight.</i></p>
<h5>Как выбрать</h5>
<ul>
<li>Решили <b>прямо сейчас</b> — <i>will</i>: <i>— The phone’s ringing. — I’ll answer it.</i></li>
<li>Решили <b>раньше</b> — <i>going to</i>: <i>I’m going to paint the kitchen this weekend.</i></li>
<li>Уже <b>договорились, записались, купили билеты</b> — Present Continuous: <i>I’m seeing the dentist tomorrow.</i></li>
<li>Прогноз: «я думаю, наверное» — <i>will</i>; «вижу, что вот-вот» — <i>going to</i>: <i>Careful! You’re going to fall!</i></li>
</ul>
<p>Слова-подсказки: <i>tomorrow, tonight, next week, soon, in two days</i>; с <i>will</i> часто <i>I think, I’m sure, probably</i>.</p>
<div class="note"><p><b>Не всё будущее — will.</b> По-русски одно время на все случаи, поэтому хочется везде ставить <i>will</i>. О планах естественнее спросить <i>What <b>are you doing</b> tonight?</i> или <i>What <b>are you going to do</b>?</i> И после <i>will</i> нет <i>to</i>: <s>I will to call you</s> → <i>I’ll call you.</i></p></div>`,
    ex:[['The phone’s ringing. — I’ll get it!','Решила только что.'],['I’m going to learn Spanish next year.','План, намерение.'],['We’re meeting Anna at 7 tonight.','Договорились, время назначено.'],['I think it’ll be sunny tomorrow.','Прогноз-мнение — will.'],['The train leaves at 6:15.','Расписание — Present Simple.']],
    q:[
     {p:'Look at those clouds! It ___ rain.',o:['is going to','will','rains'],a:0,w:'Прогноз по видимым признакам — <i>going to</i>.'},
     {p:'— I’m cold. — I ___ close the window.',o:['’ll','’m going to','close'],a:0,w:'Решение в момент речи — <i>will</i>.'},
     {p:'I ___ the dentist at 3 tomorrow. It’s booked.',o:['’m seeing','’ll see','see'],a:0,w:'Договорённость — Present Continuous.'},
     {p:'The film ___ at 8:30.',o:['starts','will be starting','is going to start'],a:0,w:'Расписание — Present Simple.'},
     {p:'I’ve already decided. I ___ a new laptop next month.',o:['’m going to buy','’ll buy','buy'],a:0,w:'Решение принято заранее — <i>going to</i>.'},
     {p:'— I’ve left my wallet at home! — Don’t worry, I ___ for the coffee.',o:['’ll pay','’m paying','pay'],a:0,w:'Предложение помощи, решение прямо сейчас — <i>will</i>.'}
    ]},
   {id:'b1-1cond',t:'Zero & first conditional',d:'Реальное условие: If it rains, we’ll stay in',
    rule:`<p><b>Условное предложение</b> состоит из двух частей: условие с <i>if</i> («если…») и результат. В этой теме — два типа <b>реальных</b> условий: <b>zero</b> (так бывает всегда) и <b>first</b> (это вполне может случиться в будущем).</p>
<h5>Zero conditional — общие истины</h5>
<span class="formula">If + Present Simple, Present Simple</span>
<p>Законы природы, правила, то, что происходит каждый раз при таком условии. <i>If</i> здесь почти равно <i>when</i> («каждый раз, когда»).</p>
<ul>
<li><i>If you heat ice, it <b>melts</b>.</i></li>
<li><i>If I drink coffee in the evening, I <b>can’t</b> sleep.</i></li>
<li><i>Plants die if they <b>don’t get</b> water.</i></li>
</ul>
<h5>First conditional — реальное будущее</h5>
<span class="formula">If + Present Simple, will / won’t + V</span>
<p>Конкретная ситуация в будущем, которая реально может произойти.</p>
<ul>
<li><i>If it <b>rains</b>, we<b>’ll stay</b> at home.</i></li>
<li><i>If you <b>don’t hurry</b>, you<b>’ll miss</b> the bus.</i></li>
<li><i>What <b>will</b> you <b>do</b> if she <b>says</b> no?</i></li>
</ul>
<p>В главной части вместо <i>will</i> бывают <i>can, may, might, should</i> или повелительное наклонение: <i>If you see Tom, <b>tell</b> him to call me. If you’re tired, you <b>can</b> go home.</i></p>
<h5>Порядок частей</h5>
<p>Части можно менять местами. Если <i>if</i> в начале, после условия ставим <b>запятую</b>; если в середине — запятая не нужна: <i>If you call, I’ll come. / I’ll come if you call.</i></p>
<h5>Unless = if … not</h5>
<p><i><b>Unless</b> you hurry, you’ll be late</i> = <i>If you <b>don’t</b> hurry, you’ll be late.</i> После <i>unless</i> глагол утвердительный: <s>Unless you don’t hurry</s>.</p>
<h5>If или when?</h5>
<p>Так же, без <i>will</i>, работают <i>when, as soon as, before, after, until</i> (подробнее — в теме Time clauses). <i>If</i> — может, и не случится; <i>when</i> — точно случится: <i>If I see him… / When I see him…</i></p>
<div class="note"><p><b>Главная ловушка:</b> по-русски «если пойдёт дождь» — будущее время, а по-английски после <i>if</i> <b>не ставим will</b>: <s>If it will rain, we’ll stay in.</s> → <i>If it <b>rains</b>, we’ll stay in.</i> <i>Will</i> нужен только в части с результатом.</p></div>`,
    ex:[['If you heat ice, it melts.','Всегда так — zero.'],['If it rains, we’ll stay at home.','Реальная возможность.'],['I’ll call you when I arrive.','После when тоже без will.'],['If you see Tom, tell him to call me.','В главной части — повелительное наклонение.'],['Unless you hurry, you’ll miss the bus.','Unless = if … not.']],
    q:[
     {p:'If you ___ hard, you’ll pass the exam.',o:['study','will study','studied'],a:0,w:'После <i>if</i> — Present Simple.'},
     {p:'If you mix red and blue, you ___ purple.',o:['get','will get','got'],a:0,w:'Общий факт — zero conditional.'},
     {p:'I’ll text you as soon as I ___ home.',o:['get','will get','got'],a:0,w:'После <i>as soon as</i> — Present Simple.'},
     {p:'We ___ (miss) the train if we don’t hurry.',gap:['will miss','’ll miss'],w:'В главной части — will + V.'},
     {p:'___ you leave now, you’ll be late.',o:['Unless','If','When'],a:0,w:'<i>Unless</i> = «если не»: если не выйдешь сейчас — опоздаешь.'},
     {p:'She won’t pass the exam unless she ___ harder.',o:['studies','doesn’t study','will study'],a:0,w:'После <i>unless</i> глагол утвердительный и без <i>will</i>.'}
    ]},
   {id:'b1-2cond',t:'Second conditional',d:'Нереальное настоящее и маловероятное будущее',
    rule:`<p><b>Second conditional</b> — условие <b>нереальное или маловероятное</b>: воображаемая ситуация в настоящем («если бы у меня было время…» — но времени нет) или мечта о будущем, которая вряд ли сбудется. По-русски это «если бы…, то… бы».</p>
<span class="formula">If + Past Simple, would + V</span>
<p>Past Simple здесь <b>не означает прошлое</b>, он показывает нереальность. Речь о «сейчас» или о будущем.</p>
<h5>Когда используем</h5>
<ul>
<li>воображаемое настоящее, не как в жизни: <i>If I <b>had</b> a car, I <b>would drive</b> to work.</i> (машины нет)</li>
<li>маловероятное будущее, мечты: <i>If I <b>won</b> the lottery, I<b>’d buy</b> a house by the sea.</i></li>
<li>совет: <i>If I <b>were</b> you, I<b>’d talk</b> to her.</i> — На твоём месте я бы…</li>
<li>гипотетические вопросы: <i>What <b>would</b> you <b>do</b> if you <b>lost</b> your phone?</i></li>
</ul>
<h5>Формы</h5>
<div class="tbl"><table><tr><th></th><th>Часть с if</th><th>Главная часть</th></tr>
<tr><td>+</td><td><i>If I <b>knew</b> his number,…</i></td><td><i>…I <b>would</b> (I’d) call him.</i></td></tr>
<tr><td>−</td><td><i>If I <b>didn’t</b> work so much,…</i></td><td><i>…I <b>wouldn’t</b> be so tired.</i></td></tr>
<tr><td>?</td><td><i>…if you <b>had</b> a free day?</i></td><td><i>What <b>would</b> you do…?</i></td></tr></table></div>
<p><i>Would</i> одинаково для всех лиц и сокращается: <i>I’d, she’d, they’d</i>. Вместо него можно <i>could</i> (смог бы) или <i>might</i> (возможно, …бы): <i>If I had more money, I <b>could</b> travel more.</i></p>
<h5>If I were</h5>
<p>После <i>if</i> для всех лиц можно ставить <b>were</b>: <i>If I were rich… If she were here…</i> В разговоре допустимо <i>was</i>, но в совете <i>If I were you</i> — только <i>were</i>.</p>
<h5>First или Second?</h5>
<div class="tbl"><table><tr><th>First — реально</th><th>Second — вряд ли / нереально</th></tr>
<tr><td><i>If I <b>see</b> him, I’ll tell him.</i> — Вполне могу увидеть.</td><td><i>If I <b>saw</b> a ghost, I’d scream.</i> — Вряд ли увижу.</td></tr>
<tr><td><i>If I <b>get</b> the job, I’ll move.</i> — Шанс есть.</td><td><i>If I <b>were</b> a bird, I’d fly.</i> — Фантазия.</td></tr></table></div>
<div class="note"><p><b>Would — только в главной части.</b> По-русски «бы» стоит в обеих частях, а в английском нет: <s>If I would have time, I would come.</s> → <i>If I <b>had</b> time, I would come.</i></p></div>`,
    ex:[['If I had more time, I would learn Italian.','Времени нет, это воображаемая ситуация.'],['If I were you, I’d talk to her.','Совет.'],['What would you do if you lost your phone?','Гипотетический вопрос.'],['If I won the lottery, I’d buy a house by the sea.','Маловероятное будущее.'],['If I had more money, I could travel more.','could = смог бы.']],
    q:[
     {p:'If I ___ a million dollars, I’d travel the world.',o:['have','had','would have'],a:1,w:'В части с <i>if</i> — Past Simple.'},
     {p:'She ___ happier if she lived by the sea.',o:['will be','would be','is'],a:1,w:'В главной части — would + V.'},
     {p:'If I ___ you, I wouldn’t sign that contract.',o:['am','were','will be'],a:1,w:'Устойчивое <i>If I were you</i> для советов.'},
     {p:'What would you do if you ___ (meet) a famous actor?',gap:['met'],w:'Past Simple от <i>meet</i> — <i>met</i>.'},
     {p:'If it ___ tomorrow, we’ll stay at home.',o:['rains','rained','would rain'],a:0,w:'Дождь вполне возможен и в главной части <i>will</i>, значит, это First conditional.'},
     {p:'If I had a car, I ___ you to the airport.',o:['would drive','will drive','drove'],a:0,w:'Машины нет — нереальное условие, в главной части <i>would</i> + V.'}
    ]},
   {id:'b1-usedto',t:'Used to / would',d:'Прошлые привычки и состояния, которых больше нет',
    rule:`<p><b>Used to</b> — «раньше (бывало), а теперь нет». Так рассказываем о <b>привычках и состояниях в прошлом</b>, которые закончились. По-русски обычно добавляем слово «раньше»: <i>I <b>used to</b> smoke.</i> — Раньше я курил.</p>
<h5>Когда используем</h5>
<ul>
<li>повторяющиеся действия в прошлом: <i>I used to <b>walk</b> to school every day.</i></li>
<li>состояния в прошлом: <i>She used to <b>have</b> long hair. There used to <b>be</b> a cinema here.</i></li>
</ul>
<h5>Формы</h5>
<span class="formula">used to + V · didn’t use to + V · Did + кто + use to + V?</span>
<div class="tbl"><table><tr><th></th><th>Пример</th></tr>
<tr><td>+</td><td><i>I <b>used to</b> play the piano.</i></td></tr>
<tr><td>−</td><td><i>I <b>didn’t use to</b> like coffee.</i></td></tr>
<tr><td>?</td><td><i><b>Did</b> you <b>use to</b> live here? — Yes, I did. / No, I didn’t.</i></td></tr></table></div>
<p>Форма одна для всех лиц: <i>I / she / they used to</i>. В отрицании и вопросе <b>-d</b> пропадает, потому что прошлое уже показывает <i>did</i>: <s>Did you used to…?</s></p>
<h5>Would для прошлых привычек</h5>
<p>О <b>повторяющихся действиях</b> можно рассказывать и с <b>would</b>, особенно в воспоминаниях: <i>Every summer we <b>would go</b> to the lake.</i> Но о <b>состояниях</b> (<i>be, have, live, like, know</i>) — только <i>used to</i>.</p>
<div class="tbl"><table><tr><th></th><th>used to</th><th>would</th></tr>
<tr><td>действия</td><td><i>I used to play football.</i></td><td><i>I would play football.</i></td></tr>
<tr><td>состояния</td><td><i>I used to live in Oslo.</i></td><td><s>I would live in Oslo.</s></td></tr></table></div>
<h5>Used to или Past Simple?</h5>
<p>Для одного события или если сказано, сколько раз, — Past Simple: <i>I <b>visited</b> her three times</i> (<s>I used to visit her three times</s>). Для привычек в настоящем <i>used to</i> не бывает — говорим <i>usually</i>: <i>I <b>usually</b> get up at 7</i> (<s>I use to get up at 7</s>).</p>
<div class="note"><p><b>Не путайте:</b> <i>I <b>used to</b> work at night</i> — раньше работал по ночам (сейчас нет). <i>I’m <b>used to</b> working at night</i> — я привык работать по ночам. Это другая конструкция (<i>be used to + -ing</i>), её разбираем на уровне B2.</p></div>`,
    ex:[['I used to play the piano.','Раньше играла, теперь нет.'],['There used to be a cinema here.','Раньше здесь был кинотеатр.'],['Did you use to have a pet?','В отрицании и вопросе — use без -d.'],['I didn’t use to like vegetables, but now I love them.','Отрицание: didn’t use to.']],
    q:[
     {p:'I ___ coffee, but now I drink it every day.',o:['didn’t use to like','don’t used to like','wasn’t used to like'],a:0,w:'Отрицание: <i>didn’t use to</i>.'},
     {p:'___ you use to live in Moscow?',o:['Did','Were','Have'],a:0,w:'Вопрос строится с <i>did</i>.'},
     {p:'When I was a child, I ___ long hair.',o:['would have','used to have','use to have'],a:1,w:'Состояние (иметь волосы) — только <i>used to</i>.'},
     {p:'There ___ be a bakery on this corner.',gap:['used to'],w:'<i>There used to be</i> — раньше здесь было.'},
     {p:'Every evening my grandfather ___ us stories.',o:['would tell','would told','use to tell'],a:0,w:'Повторяющееся действие в прошлом — <i>would</i> + V (или <i>used to tell</i>).'},
     {p:'I ___ to Paris three times when I was a student.',o:['went','used to go','would go'],a:0,w:'Сказано, сколько раз, — Past Simple.'}
    ]},
   {id:'b1-passive',t:'Passive: present & past',d:'is made, was built: когда важен объект, а не исполнитель',
    rule:`<p><b>Пассив</b> (страдательный залог) нужен, когда в центре внимания <b>предмет или само действие</b>, а не тот, кто его совершает. Исполнитель неизвестен, неважен или и так понятен. По-русски: «дом построен», «здесь говорят по-английски», «машину украли».</p>
<span class="formula">be (в нужном времени) + V3</span>
<h5>Когда используем</h5>
<ul>
<li>исполнитель неизвестен: <i>My bike <b>was stolen</b>.</i></li>
<li>исполнитель неважен или очевиден: <i>The streets <b>are cleaned</b> every morning. He <b>was arrested</b>.</i></li>
<li>процессы, факты, новости: <i>Paper <b>is made</b> from wood. Coffee <b>is grown</b> in Brazil.</i></li>
</ul>
<h5>Формы</h5>
<div class="tbl"><table><tr><th></th><th>Present Simple</th><th>Past Simple</th></tr>
<tr><td>+</td><td><i>It <b>is made</b>. They <b>are made</b>.</i></td><td><i>It <b>was built</b>. They <b>were built</b>.</i></td></tr>
<tr><td>−</td><td><i>It <b>isn’t made</b>. They <b>aren’t made</b>.</i></td><td><i>It <b>wasn’t built</b>. They <b>weren’t built</b>.</i></td></tr>
<tr><td>?</td><td><i><b>Is</b> it <b>made</b>…? <b>Are</b> they <b>made</b>…?</i></td><td><i><b>Was</b> it <b>built</b>…? <b>Were</b> they <b>built</b>…?</i></td></tr></table></div>
<p><i>Be</i> согласуем с подлежащим: <i>I am, he / she / it is, you / we / they are; I / he / she / it was, you / we / they were</i>. V3 — третья форма: <i>made, built, written, sold</i>; у правильных глаголов на -ed: <i>cleaned, invited</i>.</p>
<p>Краткие ответы: <i>Was it built in 1890? — Yes, it was. / No, it wasn’t.</i></p>
<h5>Из актива в пассив</h5>
<p><i>Leonardo <b>painted</b> the Mona Lisa.</i> → <i>The Mona Lisa <b>was painted</b> by Leonardo.</i> Дополнение становится подлежащим, время сохраняется, глагол превращается в <i>be</i> + V3.</p>
<h5>By — кем</h5>
<p>Исполнителя вводим через <b>by</b>, только если он важен: <i>The book was written <b>by</b> Tolstoy.</i> Обычно его просто не называем: <s>My bike was stolen by someone.</s> → <i>My bike was stolen.</i></p>
<p>Пассив есть и в других временах (<i>has been sold, will be built</i>), а здесь — основа.</p>
<div class="note"><p><b>Не теряйте be.</b> По-русски «дом построен в 1890 году» — без связки, а в английском <i>be</i> обязателен: <s>The house built in 1890.</s> → <i>The house <b>was</b> built in 1890.</i> И нужна именно третья форма: <s>was build</s> → <i>was <b>built</b></i>.</p></div>`,
    ex:[['English is spoken all over the world.','Важно, где говорят, а не кто.'],['This bridge was built in 1890.','Кто строил — неважно.'],['The Mona Lisa was painted by Leonardo da Vinci.','Исполнитель через by.'],['Coffee is grown in Brazil and Colombia.','Факт — Present Simple Passive.'],['Were you invited to the wedding? — Yes, I was.','Вопрос и краткий ответ.']],
    q:[
     {p:'Paper ___ from wood.',o:['makes','is made','made'],a:1,w:'Общий факт, пассив в Present Simple.'},
     {p:'The Mona Lisa ___ by Leonardo da Vinci.',o:['painted','was painted','is painting'],a:1,w:'Прошлое событие, пассив в Past Simple.'},
     {p:'These cars ___ in Germany.',o:['are produced','produce','were produce'],a:0,w:'Машины не производят сами — нужен пассив: are + V3.'},
     {p:'My bike ___ (steal) last night.',gap:['was stolen'],w:'Past Simple Passive: <i>was stolen</i>.'},
     {p:'When ___ the Eiffel Tower ___?',o:['was … built','did … build','is … built'],a:0,w:'Вопрос в пассиве: was + подлежащее + V3.'},
     {p:'The rooms ___ every day.',o:['are cleaned','is cleaned','clean'],a:0,w:'<i>Rooms</i> — мн. ч., поэтому <i>are</i> + V3.'}
    ]},
   {id:'b1-rel',t:'Relative clauses (defining)',d:'who, which, that, whose, where',
    rule:`<p><b>Определительное придаточное</b> (defining relative clause) уточняет, <b>о ком или о чём именно</b> идёт речь. Без него непонятно, кого мы имеем в виду: <i>The man <b>who called you</b> is my boss.</i> — Мужчина, который тебе звонил, — мой начальник.</p>
<h5>Связки</h5>
<div class="tbl"><table><tr><th>Слово</th><th>Для чего</th><th>Пример</th></tr>
<tr><td><b>who</b></td><td>люди</td><td><i>the woman <b>who</b> lives next door</i></td></tr>
<tr><td><b>which</b></td><td>предметы, животные</td><td><i>the car <b>which</b> I bought</i></td></tr>
<tr><td><b>that</b></td><td>и люди, и предметы (в разговоре — чаще всего)</td><td><i>the film <b>that</b> we saw, the man <b>that</b> helped me</i></td></tr>
<tr><td><b>whose</b></td><td>чей, у которого</td><td><i>the boy <b>whose</b> father is a pilot</i></td></tr>
<tr><td><b>where</b></td><td>место, где</td><td><i>the café <b>where</b> we met</i></td></tr>
<tr><td><b>when</b></td><td>время, когда</td><td><i>the day <b>when</b> we met</i></td></tr></table></div>
<h5>Когда связку можно опустить</h5>
<p>Если после связки идёт <b>своё подлежащее</b>, связку (<i>who, which, that</i>) можно убрать: <i>the book (that) <b>I</b> bought, the people (who) <b>we</b> met</i>. Если сразу после неё <b>глагол</b>, связка сама служит подлежащим и обязательна: <i>the man <b>who</b> called</i>, а не <s>the man called you</s>.</p>
<h5>Частые ошибки</h5>
<ul>
<li>не повторяем местоимение — связка его уже заменяет: <s>the book that I bought it</s> → <i>the book that I bought</i>.</li>
<li><i>what</i> не бывает связкой после существительного: <s>the film what I saw</s> → <i>the film that I saw</i>.</li>
<li><i>which</i> — не для людей: <s>the people which work here</s> → <i>the people who work here</i>.</li>
<li>предлог обычно уходит в конец: <i>the town (that) I grew up <b>in</b>, the girl (who) I talked <b>to</b></i>.</li>
</ul>
<div class="note"><p><b>Без запятых.</b> По-русски перед «который» всегда ставим запятую, а в английском определительном придаточном её нет: <i>The girl who sits next to me is from Spain.</i> С запятыми получится другой тип придаточного — дополнительная информация «кстати» (тема B2).</p></div>`,
    ex:[['The man who called you is my boss.','Какой мужчина? Тот, что звонил.'],['This is the phone (that) I bought yesterday.','that можно опустить.'],['That’s the café where we met.','where — место.'],['The town I grew up in is very small.','Связка опущена, предлог в конце.'],['Do you remember the day when we met?','when — время.']],
    q:[
     {p:'The girl ___ sits next to me is from Spain.',o:['who','which','where'],a:0,w:'Человек — <i>who</i> или <i>that</i>.'},
     {p:'Did you get the email ___ I sent you?',o:['that','who','whose'],a:0,w:'Предмет — <i>that</i> / <i>which</i>, можно и без связки.'},
     {p:'That’s the boy ___ father is a pilot.',gap:['whose'],w:'«Чей» отец — <i>whose</i>.'},
     {p:'This is the hotel ___ we stayed last summer.',o:['where','which','who'],a:0,w:'Место, где что-то происходило, — <i>where</i>.'},
     {p:'The film ___ we watched last night was great.',o:['that','what','who'],a:0,w:'<i>What</i> не бывает связкой после существительного; о фильме — <i>that</i> / <i>which</i>.'},
     {p:'Is this the book you were looking ___?',o:['for','for it','it'],a:0,w:'Предлог уходит в конец, а местоимение <i>it</i> не повторяем.'}
    ]},
   {id:'b1-modals',t:'Modals: advice & obligation',d:'should, must, have to, mustn’t, don’t have to',
    rule:`<p>Модальные глаголы показывают <b>отношение</b> к действию: стоит ли это делать, нужно ли, можно ли. В этой теме — совет, необходимость и запрет.</p>
<h5>Значения</h5>
<div class="tbl"><table><tr><th>Глагол</th><th>Значение</th><th>Пример</th></tr>
<tr><td><b>should</b> / <b>shouldn’t</b></td><td>совет, мнение: «стоит, следует» / «не стоит»</td><td><i>You <b>should</b> see a doctor. You <b>shouldn’t</b> eat so late.</i></td></tr>
<tr><td><b>must</b></td><td>сильная необходимость, которую чувствует говорящий; правила, таблички</td><td><i>I <b>must</b> call my mum. Passengers <b>must</b> wear seat belts.</i></td></tr>
<tr><td><b>have to</b></td><td>обязанность из-за обстоятельств: работа, закон, расписание</td><td><i>I <b>have to</b> wear a uniform at work.</i></td></tr>
<tr><td><b>mustn’t</b></td><td>нельзя, запрещено</td><td><i>You <b>mustn’t</b> park here.</i></td></tr>
<tr><td><b>don’t have to</b></td><td>не нужно, не обязательно (но можно)</td><td><i>You <b>don’t have to</b> bring anything.</i></td></tr></table></div>
<h5>Формы</h5>
<p><b>Should, must</b> — модальные: одинаковы для всех лиц, после них глагол без <i>to</i>, вопрос и отрицание без <i>do</i>: <i>She should go. <b>Should</b> I call him? You shouldn’t worry.</i> Нельзя <s>she shoulds</s>, <s>must to go</s>.</p>
<p><b>Have to</b> — обычный глагол: <i>he / she / it <b>has to</b></i>, вопрос и отрицание с <i>do / does</i>:</p>
<span class="formula">I have to · she has to · I don’t have to · she doesn’t have to · Do you have to…? · Does he have to…?</span>
<h5>Прошлое и будущее</h5>
<p>У <i>must</i> нет прошедшего и будущего — берём <i>have to</i>: <i>Yesterday I <b>had to</b> work late. Tomorrow I’ll <b>have to</b> get up early. <b>Did</b> you <b>have to</b> wait?</i></p>
<h5>Must или have to?</h5>
<p>Часто подходят оба. <i>Must</i> — «я сам считаю, что надо»: <i>I must lose weight.</i> <i>Have to</i> — «так требуют обстоятельства»: <i>I have to work on Saturdays</i> (такой график). В разговоре <i>have to</i> звучит чаще; ещё говорят <i>have got to</i>: <i>I’ve got to go.</i></p>
<div class="note"><p><b>Главная ловушка:</b> <i>mustn’t</i> и <i>don’t have to</i> — совсем не одно и то же. <i>You <b>mustn’t</b> tell her</i> — нельзя ей говорить. <i>You <b>don’t have to</b> tell her</i> — можно не говорить, как хочешь. Русское «не надо» может значить и то и другое, поэтому каждый раз проверяйте: это запрет или просто нет необходимости?</p></div>`,
    ex:[['You should try this cake.','Совет.'],['I have to get up at 6 for work.','Обязанность.'],['You mustn’t park here.','Запрет.'],['You don’t have to bring anything.','Не нужно, но можно.'],['Did you have to wait long? — Yes, I had to wait for an hour.','Прошлое — had to.']],
    q:[
     {p:'You look tired. You ___ go to bed earlier.',o:['should','mustn’t','don’t have to'],a:0,w:'Совет — <i>should</i>.'},
     {p:'Passengers ___ smoke on the plane.',o:['mustn’t','don’t have to','shouldn’t to'],a:0,w:'Запрет — <i>mustn’t</i>.'},
     {p:'Tomorrow is Sunday, so I ___ get up early.',o:['don’t have to','mustn’t','have to'],a:0,w:'Нет необходимости — <i>don’t have to</i>.'},
     {p:'She ___ work on Saturdays. Her boss insists.',o:['has to','have to','must to'],a:0,w:'he / she — <i>has to</i>; после <i>must</i> частицу <i>to</i> не ставим.'},
     {p:'Yesterday I ___ stay at work until 9.',o:['had to','must','musted'],a:0,w:'У <i>must</i> нет прошедшего времени — <i>had to</i>.'},
     {p:'___ I ___ bring my passport?',o:['Do … have to','Have … to','Does … have to'],a:0,w:'Вопрос с <i>have to</i> строится через <i>do</i>: <i>Do I have to…?</i>'}
    ]},
   {id:'b1-gerinf',t:'Gerund vs infinitive',d:'enjoy doing, want to do, stop doing / to do',
    rule:`<p>Когда после одного глагола идёт второй, он стоит либо в форме <b>-ing</b> (герундий: <i>doing</i>), либо <b>to + V</b> (инфинитив: <i>to do</i>). Выбор зависит от первого глагола, и чаще всего его нужно просто запомнить.</p>
<h5>Какие глаголы с чем</h5>
<div class="tbl"><table><tr><th>+ V-ing</th><th>+ to V</th></tr>
<tr><td><i>enjoy, don’t mind, can’t stand, finish, avoid, keep, miss, practise, suggest, give up, feel like, spend (time)</i></td><td><i>want, would like, decide, plan, hope, expect, agree, refuse, promise, learn, need, manage, afford, offer</i></td></tr>
<tr><td><i>I enjoy <b>cooking</b>. Do you mind <b>waiting</b>?</i></td><td><i>We decided <b>to stay</b>. I hope <b>to see</b> you soon.</i></td></tr></table></div>
<p>После <i>like, love, hate, start, begin</i> возможны оба варианта почти без разницы: <i>It started <b>raining</b> / <b>to rain</b>.</i> Но <i>would like / would love</i> — только с <b>to</b>: <i>I’d like <b>to go</b>.</i></p>
<h5>Глаголы, которые меняют смысл</h5>
<div class="tbl"><table><tr><th></th><th>+ V-ing</th><th>+ to V</th></tr>
<tr><td><b>remember</b></td><td>помнить, что было: <i>I remember <b>locking</b> the door.</i></td><td>не забыть сделать: <i>Remember <b>to lock</b> the door.</i></td></tr>
<tr><td><b>forget</b></td><td>забыть, что было (обычно с <i>never</i>): <i>I’ll never forget <b>meeting</b> him.</i></td><td>забыть сделать: <i>I forgot <b>to buy</b> milk.</i></td></tr>
<tr><td><b>stop</b></td><td>перестать, бросить: <i>He stopped <b>smoking</b>.</i></td><td>остановиться, чтобы: <i>He stopped <b>to buy</b> water.</i></td></tr>
<tr><td><b>try</b></td><td>попробовать как способ: <i>Try <b>restarting</b> the computer.</i></td><td>постараться: <i>I tried <b>to open</b> it, but I couldn’t.</i></td></tr></table></div>
<h5>Всегда -ing</h5>
<ul>
<li>после <b>предлогов</b>: <i>I’m interested <b>in learning</b> Chinese. Thanks <b>for helping</b>. She left <b>without saying</b> goodbye.</i></li>
<li>когда действие — <b>подлежащее</b>: <i><b>Swimming</b> is good for you.</i></li>
</ul>
<h5>Всегда to V</h5>
<ul>
<li>после прилагательных: <i>It’s easy <b>to learn</b>. I’m happy <b>to help</b>.</i></li>
<li>в значении «чтобы»: <i>I went to the shop <b>to buy</b> bread.</i></li>
</ul>
<div class="note"><p><b>Русское «чтобы» — это to, а не for:</b> <s>I came here for study.</s> → <i>I came here <b>to study</b>.</i> А в <i>look forward to</i> слово <i>to</i> — предлог, поэтому дальше <b>-ing</b>: <i>I’m looking forward to <b>seeing</b> you.</i></p></div>`,
    ex:[['I enjoy cooking.','enjoy + -ing.'],['We decided to stay.','decide + to.'],['Remember to lock the door. / I remember locking the door.','Не забудь запереть / помню, что запер.'],['He stopped to buy some water.','Остановился, чтобы купить воды.'],['I’m looking forward to seeing you.','to здесь предлог, поэтому -ing.']],
    q:[
     {p:'Would you mind ___ the window?',o:['opening','to open','open'],a:0,w:'<i>mind</i> + -ing.'},
     {p:'She refused ___ the question.',o:['to answer','answering','answer'],a:0,w:'<i>refuse</i> + to.'},
     {p:'Don’t forget ___ milk on the way home!',o:['to buy','buying'],a:0,w:'Задача на будущее — <i>forget to do</i>.'},
     {p:'I’m thinking of ___ (change) my job.',gap:['changing'],w:'После предлога (<i>of</i>) — -ing.'},
     {p:'He stopped ___ at 30. Now he’s much healthier.',o:['smoking','to smoke'],a:0,w:'Бросил — <i>stop doing</i>.'},
     {p:'I went to the bank ___ some money.',o:['to get','for get','getting'],a:0,w:'Цель, «чтобы» — <i>to</i> + V.'}
    ]},
   {id:'b1-reported',t:'Reported speech: statements',d:'He said (that) he was tired; согласование времён',
    rule:`<p><b>Косвенная речь</b> — пересказ чужих слов: «Она сказала, что устала». Если глагол речи в прошлом (<i>said, told</i>), время в пересказе обычно <b>сдвигается на шаг назад</b>.</p>
<span class="formula">He said (that) + подлежащее + сдвинутое время</span>
<h5>Сдвиг времён</h5>
<div class="tbl"><table><tr><th>Прямая речь</th><th>Косвенная речь</th></tr>
<tr><td>Present Simple: <i>“I <b>live</b> here.”</i></td><td>Past Simple: <i>He said he <b>lived</b> there.</i></td></tr>
<tr><td>Present Continuous: <i>“I’<b>m working</b>.”</i></td><td>Past Continuous: <i>She said she <b>was working</b>.</i></td></tr>
<tr><td>Past Simple: <i>“I <b>saw</b> him.”</i></td><td>Past Perfect: <i>She said she <b>had seen</b> him.</i></td></tr>
<tr><td>Present Perfect: <i>“I’<b>ve finished</b>.”</i></td><td>Past Perfect: <i>He said he <b>had finished</b>.</i></td></tr>
<tr><td><i>will</i>: <i>“I’<b>ll</b> call.”</i></td><td><i>would</i>: <i>She said she <b>would</b> call.</i></td></tr>
<tr><td><i>can</i>: <i>“I <b>can</b> swim.”</i></td><td><i>could</i>: <i>He said he <b>could</b> swim.</i></td></tr>
<tr><td><i>must / have to</i>: <i>“I <b>must</b> go.”</i></td><td><i>had to</i>: <i>She said she <b>had to</b> go.</i></td></tr></table></div>
<p>Не меняются <i>would, could, should, might</i> и Past Perfect. Если глагол речи в настоящем (<i>says</i>), время не сдвигаем: <i>She <b>says</b> she <b>is</b> tired.</i> Если сказанное до сих пор правда, сдвиг можно не делать: <i>He said he <b>lives</b> in Paris.</i></p>
<h5>Местоимения, время и место</h5>
<p>Местоимения меняем по смыслу: <i>“I love <b>you</b>.” → He said he loved <b>me</b>.</i> Слова времени и места тоже меняются, если пересказываем в другой день или в другом месте:</p>
<div class="tbl"><table><tr><th>Было</th><th>Стало</th></tr>
<tr><td><i>today / tonight</i></td><td><i>that day / that night</i></td></tr>
<tr><td><i>tomorrow</i></td><td><i>the next day</i></td></tr>
<tr><td><i>yesterday</i></td><td><i>the day before</i></td></tr>
<tr><td><i>next week / last week</i></td><td><i>the following week / the week before</i></td></tr>
<tr><td><i>now / here / this</i></td><td><i>then / there / that</i></td></tr></table></div>
<h5>Say или tell?</h5>
<p><b>Say</b> — без «кому»: <i>She <b>said</b> (that) she was busy.</i> <b>Tell</b> — всегда с «кому»: <i>She <b>told me</b> (that) she was busy.</i> Нельзя <s>She said me</s>, <s>She told that</s>. Слово <i>that</i> можно опустить.</p>
<div class="note"><p><b>Главное отличие от русского:</b> «Он сказал, что устал / что позвонит» — по-русски время то же, что в прямой речи. По-английски после <i>said / told</i> по умолчанию делаем шаг назад: <i>He said he <b>was</b> tired. He said he <b>would</b> call.</i></p></div>`,
    ex:[['“I’m tired.” → She said she was tired.','Время сдвинулось: am → was.'],['“We’ll call you tomorrow.” → They said they would call me the next day.','will → would, tomorrow → the next day.'],['“I’ve lost my keys.” → He told me he had lost his keys.','tell + кому.'],['“I’m working.” → She said she was working.','Present Continuous → Past Continuous.'],['“I have to go now.” → He said he had to go then.','have to → had to, now → then.']],
    q:[
     {p:'“I live in London.” → He said he ___ in London.',o:['lived','has lived','will live'],a:0,w:'Present Simple → Past Simple.'},
     {p:'“I can swim.” → She said she ___ swim.',gap:['could'],w:'<i>can</i> → <i>could</i>.'},
     {p:'She ___ me that she was busy.',o:['told','said','spoke'],a:0,w:'После глагола стоит «кому» (<i>me</i>) — значит, <i>told</i>.'},
     {p:'“I will help you.” → He said he ___ help me.',o:['would','will','can'],a:0,w:'<i>will</i> → <i>would</i>.'},
     {p:'“I saw him yesterday.” → She said she had seen him ___.',o:['the day before','yesterday','tomorrow'],a:0,w:'<i>yesterday</i> → <i>the day before</i>.'},
     {p:'“I’m watching TV.” → He said he ___ TV.',o:['was watching','is watching','watched'],a:0,w:'Present Continuous → Past Continuous.'}
    ]},
   {id:'b1-pastperf',t:'Past Perfect',d:'Действие до другого действия в прошлом',
    rule:`<p><b>Past Perfect</b> («предпрошедшее») показывает, что действие случилось <b>раньше</b> другого действия или момента в прошлом. Мы уже рассказываем о прошлом и отступаем ещё на шаг назад.</p>
<h5>Когда используем</h5>
<ul>
<li>одно действие раньше другого: <i>When we arrived, the film <b>had</b> already <b>started</b>.</i> (сначала начался фильм, потом пришли мы)</li>
<li>к определённому моменту в прошлом: <i>By 10 o’clock I <b>had finished</b> the report.</i></li>
<li>опыт до момента в прошлом: <i>She <b>had never seen</b> snow before she moved to Canada.</i></li>
<li>причина в прошлом: <i>I was hungry because I <b>hadn’t eaten</b> all day.</i></li>
</ul>
<h5>Формы</h5>
<span class="formula">had + V3 — одинаково для всех лиц</span>
<div class="tbl"><table><tr><th></th><th>Пример</th></tr>
<tr><td>+</td><td><i>I / you / he / she / it / we / they <b>had left</b> (I’d left, she’d left)</i></td></tr>
<tr><td>−</td><td><i>He <b>hadn’t</b> (had not) <b>seen</b> it.</i></td></tr>
<tr><td>?</td><td><i><b>Had</b> you <b>met</b> her before?</i></td></tr>
<tr><td>краткий ответ</td><td><i>Yes, I had. / No, I hadn’t.</i></td></tr></table></div>
<p><i>’d</i> бывает и <i>had</i>, и <i>would</i>: после <i>’d</i> + V3 — это <i>had</i> (<i>I’d seen</i>), после <i>’d</i> + V — <i>would</i> (<i>I’d see</i>).</p>
<h5>Слова-подсказки</h5>
<p><i>when, by the time, before, after, already, just, never… before, because</i>.</p>
<h5>Past Simple или Past Perfect?</h5>
<div class="tbl"><table><tr><th>Past Simple</th><th>Past Perfect</th></tr>
<tr><td><i>When I arrived, she <b>left</b>.</i> — Я пришла, и она ушла.</td><td><i>When I arrived, she <b>had left</b>.</i> — Она ушла ещё до моего прихода.</td></tr></table></div>
<p>Если события идут по порядку, хватит Past Simple: <i>I got up, had a shower and went to work.</i> С <i>before</i> и <i>after</i> порядок и так ясен, поэтому часто подходит и Past Simple: <i>After he (had) finished, he went home.</i></p>
<div class="note"><p><b>Нужна «точка» в прошлом.</b> Past Perfect не значит просто «давно»: <s>I had visited London in 2010.</s> → <i>I <b>visited</b> London in 2010.</i> Без другого события или момента, к которому мы «отступаем», это обычный Past Simple.</p></div>`,
    ex:[['When we arrived, the film had already started.','Сначала начался фильм, потом пришли мы.'],['She had never seen snow before she moved to Canada.','Опыт до момента в прошлом.'],['By the time I called, he had left.','Ушёл раньше, чем я позвонила.'],['I was hungry because I hadn’t eaten all day.','Причина случилась раньше.'],['Had you met her before the party? — No, I hadn’t.','Вопрос и краткий ответ.']],
    q:[
     {p:'When I got to the station, the train ___.',o:['left','had left','has left'],a:1,w:'Поезд ушёл <b>до того</b>, как я пришла.'},
     {p:'I didn’t recognise him because he ___ (change) a lot.',gap:['had changed','’d changed'],w:'Сначала изменился, потом я его не узнала.'},
     {p:'She ___ the book, so she knew the ending.',o:['had read','has read','reads'],a:0,w:'Прочитала раньше, чем узнала концовку.'},
     {p:'By the time we finished dinner, the guests ___ home.',o:['had gone','have gone','go'],a:0,w:'<i>By the time</i> — сильный маркер Past Perfect.'},
     {p:'___ you ever ___ sushi before that trip?',o:['Had … tried','Have … tried','Did … tried'],a:0,w:'Опыт до момента в прошлом — <i>Had you tried…?</i>'},
     {p:'I ___ Paris in 2015. It was amazing.',o:['visited','had visited','have visited'],a:0,w:'Просто прошлое с датой, без другого события раньше — Past Simple.'}
    ]}
  ]},
 {id:'b2',lab:[42,0,'start'],code:'B2',band:'b',camp:'Ледник',name:'Выше среднего',en:'Upper-Intermediate',hours:[500,600],x:640,y:300,
  cando:'Свободно поддерживаю разговор на многие темы, аргументирую позицию, понимаю основную мысль сложных текстов.',
  vocab:['Медиа и новости','Наука и технологии','Общество и социальные проблемы','Деньги и потребление','Работа: навыки, собеседования','Коллокации: make / do / take / have','Фразовые глаголы','Идиомы на каждый день','Словообразование: приставки и суффиксы'],
  topics:[
   {id:'b2-3cond',t:'Third conditional',d:'Нереальное прошлое: «если бы тогда…, то…»',
    rule:`<p><b>Third conditional</b> (условие третьего типа) — воображаемое прошлое. Говорим о том, что <b>не случилось</b>, и о том, каким был бы результат. Изменить уже ничего нельзя, поэтому отсюда сожаления, упрёки и облегчение: «если бы я тогда…».</p>
<h5>Формула</h5>
<span class="formula">If + Past Perfect, would have + V3</span>
<p>Обе части — о прошлом. Части можно менять местами; если <i>if</i> стоит второй, запятая не нужна: <i>I <b>would have helped</b> if you <b>had asked</b>.</i></p>
<h5>Когда используем</h5>
<ul>
<li>сожаление: <i>If I <b>had left</b> earlier, I <b>wouldn’t have missed</b> the train.</i> (вышла поздно и опоздала)</li>
<li>упрёк: <i>If you <b>had told</b> me, I <b>would have helped</b>.</i></li>
<li>облегчение: <i>If he <b>hadn’t braked</b>, he <b>would have hit</b> the dog.</i></li>
<li>рассуждение о прошлом: <i>If it <b>hadn’t rained</b>, we <b>would have had</b> a picnic.</i></li>
</ul>
<p>Вместо <i>would</i> можно <b>could have</b> (смог бы) и <b>might have</b> (возможно, …): <i>If we had booked earlier, we <b>could have got</b> cheaper tickets.</i></p>
<h5>Отрицание и вопрос</h5>
<ul>
<li>отрицание в любой части: <i>If I <b>hadn’t</b> seen the sign, I <b>wouldn’t have</b> stopped.</i></li>
<li>вопрос — к результату: <i>What <b>would</b> you <b>have done</b> if you had lost your passport?</i></li>
</ul>
<h5>Сравните со вторым типом</h5>
<div class="tbl"><table><tr><th>Тип</th><th>Формула</th><th>Пример</th></tr>
<tr><td>второй: нереально сейчас</td><td>If + Past Simple, would + V</td><td><i>If I <b>had</b> time, I <b>would come</b>.</i> — Если бы у меня было время (сейчас), я бы пришла.</td></tr>
<tr><td>третий: не случилось тогда</td><td>If + Past Perfect, would have + V3</td><td><i>If I <b>had had</b> time, I <b>would have come</b>.</i> — Если бы у меня тогда было время, я бы пришла.</td></tr></table></div>
<p>По-русски оба звучат одинаково («если бы…, то бы…»), поэтому всегда спрашивайте себя: это про сейчас или про прошлое?</p>
<h5>Сокращения и ошибки</h5>
<ul>
<li><i>’d</i> = <i>had</i> в части с if и <i>would</i> в результате: <i>If I’d known, I’d have come.</i></li>
<li><i>would</i> не ставим в часть с if: <s>If I would have known</s> → <i>If I had known</i>.</li>
<li>результат в прошлом — не <i>would + V</i>: <s>I would come</s> → <i>I would have come</i>.</li>
<li>в разговоре <i>would have</i> звучит как «вудэв»; писать <s>would of</s> нельзя.</li>
</ul>
<p>В официальной речи <i>if</i> можно убрать, поставив <i>had</i> вперёд: <i><b>Had I known</b>, I would have come.</i></p>
<div class="note"><p><b>Запомните «два had»:</b> в условии <i>had + V3</i>, в результате <i>would have + V3</i>. Третья форма глагола есть в обеих частях.</p></div>`,
    ex:[['If I had left earlier, I wouldn’t have missed the train.','Если бы я вышла раньше, я бы не опоздала на поезд.'],['If you had told me, I would have helped.','Если бы ты мне сказал, я бы помогла.'],['If it hadn’t rained, we would have had a picnic.','Если бы не пошёл дождь, мы бы устроили пикник.'],['What would you have done if you had lost your passport?','Что бы ты сделал, если бы потерял паспорт?']],
    q:[
     {p:'If we ___ the map, we wouldn’t have got lost.',o:['had taken','took','would take'],a:0,w:'Третий тип: в части с <i>if</i> Past Perfect.'},
     {p:'If he had studied harder, he ___ the exam.',o:['would pass','would have passed','passed'],a:1,w:'Результат в прошлом: would have + V3.'},
     {p:'If I ___ about the party, I would have come.',o:['knew','had known','would know'],a:1,w:'Не знала тогда — Past Perfect: <i>had known</i>.'},
     {p:'If you ___ (tell) me, I would have helped you.',gap:['had told','’d told',"'d told"],w:'Past Perfect: <i>had told</i>.'},
     {p:'If she had caught the bus, she ___ late.',o:['wouldn’t have been','wouldn’t be','hadn’t been'],a:0,w:'Результат в прошлом: <i>wouldn’t have been</i>.'}
    ]},
   {id:'b2-wish',t:'Wish / If only / would rather',d:'Сожаления о настоящем и прошлом, раздражение, предпочтения',
    rule:`<p>Конструкции с <b>wish</b> и <b>if only</b> выражают сожаление: «жаль, что…», «вот бы…». Главное правило — время делаем на шаг «прошлее», чем реальность. <b>If only</b> значит то же самое, но звучит эмоциональнее.</p>
<h5>Три вида wish</h5>
<div class="tbl"><table><tr><th>О чём</th><th>Формула</th><th>Пример</th></tr>
<tr><td>настоящее: жаль, что сейчас так</td><td>wish + Past Simple / Continuous</td><td><i>I wish I <b>knew</b> the answer. I wish it <b>wasn’t raining</b>.</i></td></tr>
<tr><td>прошлое: жаль, что так было</td><td>wish + Past Perfect</td><td><i>I wish I <b>hadn’t said</b> that.</i></td></tr>
<tr><td>чужое поведение, раздражение</td><td>wish + would + V</td><td><i>I wish you <b>would stop</b> interrupting!</i></td></tr></table></div>
<ul>
<li>способность — <b>could</b>: <i>I wish I <b>could</b> swim.</i> О прошлом — <i>could have</i>: <i>I wish I <b>could have</b> come.</i></li>
<li>с <i>be</i> после I / he / she / it лучше <b>were</b>: <i>I wish I <b>were</b> taller.</i> (<i>was</i> — разговорный вариант)</li>
<li><i>wish + would</i> не говорим о себе: <s>I wish I would</s> → <i>I wish I could / I wish I did</i>.</li>
<li>пожелание на будущее — не <i>wish</i>, а <i>hope</i>: <i>I <b>hope</b> you pass</i> (<s>I wish you will pass</s>). Но <i>wish</i> + существительное возможно: <i>I wish you luck.</i></li>
</ul>
<h5>Would rather — предпочтения</h5>
<div class="tbl"><table><tr><th>Кто</th><th>Формула</th><th>Пример</th></tr>
<tr><td>я сам(а)</td><td>would rather + V (than + V)</td><td><i>I’d rather <b>stay</b> in tonight than <b>go</b> out.</i></td></tr>
<tr><td>другой человек, сейчас / потом</td><td>would rather + кто + Past Simple</td><td><i>I’d rather you <b>didn’t smoke</b> here.</i></td></tr>
<tr><td>другой человек, прошлое</td><td>would rather + кто + Past Perfect</td><td><i>I’d rather you <b>hadn’t told</b> her.</i></td></tr></table></div>
<p>О себе — без <i>to</i>: <s>I’d rather to stay</s>. Отрицание: <i>I’d rather <b>not</b> talk about it.</i> Так же устроено <i>It’s time</i>: <i>It’s time we <b>went</b> home.</i></p>
<div class="note"><p><b>Сдвиг назад:</b> настоящее → Past Simple, прошлое → Past Perfect. Форма прошедшая, а смысл — о настоящем.</p></div>`,
    ex:[['I wish I knew the answer.','Не знаю, а хотелось бы.'],['I wish I hadn’t said that.','Сказала, и жалею.'],['I wish it would stop raining!','Хочется перемен, раздражение.']],
    q:[
     {p:'I wish I ___ taller.',o:['am','were','would be'],a:1,w:'О настоящем — Past Simple, с be обычно <i>were</i>.'},
     {p:'She wishes she ___ that dress. It was a waste of money.',o:['didn’t buy','hadn’t bought','wouldn’t buy'],a:1,w:'Сожаление о прошлом — Past Perfect.'},
     {p:'I wish my neighbours ___ so much noise!',o:['wouldn’t make','didn’t made','hadn’t make'],a:0,w:'Раздражение от чужого поведения — <i>would</i>.'},
     {p:'If only I ___ (have) more free time!',gap:['had'],w:'О настоящем — Past Simple: <i>had</i>.'},
     {p:'I wish I ___ speak Chinese.',o:['could','can','will'],a:0,w:'Способность — <i>could</i>.'},
     {p:'I’d rather you ___ in here. It’s a non-smoking room.',o:['didn’t smoke','don’t smoke','not to smoke'],a:0,w:'<i>would rather</i> + другой человек + Past Simple.'}
    ]},
   {id:'b2-deduction',t:'Modals of deduction',d:'must / might / can’t (have) — логические выводы',
    rule:`<p><b>Modals of deduction</b> — модальные глаголы, которыми мы делаем <b>логический вывод</b> по фактам: «наверняка», «возможно», «не может быть». Это не долг и не разрешение, а степень уверенности.</p>
<h5>Шкала уверенности</h5>
<div class="tbl"><table><tr><th>Уверенность</th><th>О настоящем</th><th>О прошлом</th></tr>
<tr><td>почти 100% «да»</td><td><i>She <b>must be</b> tired.</i></td><td><i>She <b>must have been</b> tired.</i></td></tr>
<tr><td>возможно</td><td><i>He <b>might / may / could be</b> at work.</i></td><td><i>He <b>might / may / could have missed</b> the bus.</i></td></tr>
<tr><td>возможно, нет</td><td><i>He <b>might not / may not</b> know.</i></td><td><i>He <b>might not have</b> seen it.</i></td></tr>
<tr><td>почти 100% «нет»</td><td><i>It <b>can’t / couldn’t be</b> true.</i></td><td><i>It <b>can’t / couldn’t have been</b> him.</i></td></tr></table></div>
<h5>Формы</h5>
<span class="formula">настоящее: modal + V · modal + be + V-ing</span>
<span class="formula">прошлое: modal + have + V3 · modal + have been + V-ing</span>
<p>Процесс прямо сейчас: <i>They <b>must be sleeping</b> — the lights are off.</i> Процесс в прошлом: <i>You <b>must have been dreaming</b>.</i></p>
<h5>Частые ошибки</h5>
<ul>
<li>«наверняка нет» — <b>can’t</b>, а не <i>mustn’t</i>: <s>He mustn’t be at home</s> → <i>He <b>can’t</b> be at home.</i> <i>Mustn’t</i> — это запрет.</li>
<li><b>couldn’t</b> ≠ <b>might not</b>: <i>It couldn’t be him</i> — точно не он; <i>It might not be him</i> — возможно, не он.</li>
<li>о конкретной ситуации «возможно» — не <i>can</i>: <s>He can be at work now</s> → <i>He <b>could / might</b> be at work now.</i></li>
<li>о прошлом — <i>have + V3</i>, а не прошедшая форма: <s>She must was</s> → <i>She <b>must have been</b></i>.</li>
</ul>
<p>Если мы знаем факт точно, модальный не нужен: <i>He <b>is</b> at home</i> — я его вижу.</p>
<div class="note"><p><b>Подсказка:</b> must и can’t — зеркальная пара: <i>It must be true</i> — «наверняка правда», <i>It can’t be true</i> — «не может быть».</p></div>`,
    ex:[['She must be tired — she’s been working all day.','Вывод о настоящем.'],['He can’t be at home; his car isn’t there.','Уверены, что нет.'],['They might have missed the bus.','Предположение о прошлом.']],
    q:[
     {p:'The lights are off. They ___ be out.',o:['must','can’t','should'],a:0,w:'Логичный вывод «наверняка».'},
     {p:'He ___ be French — he doesn’t speak a word of French.',o:['must','can’t','might'],a:1,w:'Уверены, что нет — <i>can’t</i>.'},
     {p:'I can’t find my wallet. I ___ left it at the café.',o:['might have','can’t','must'],a:0,w:'Предположение о прошлом: modal + have + V3.'},
     {p:'She passed the exam easily. She ___ studied a lot.',o:['must have','can’t have','mustn’t'],a:0,w:'Уверенный вывод о прошлом.'},
     {p:'It ___ have been Tom who called — he’s on a plane.',o:['can’t','must','should'],a:0,w:'Невозможно — <i>can’t have</i>.'}
    ]},
   {id:'b2-passive',t:'Passive: all tenses',d:'is being done, has been done, will be done',
    rule:`<p><b>Passive voice</b> (страдательный залог) нужен, когда важно, <b>что</b> произошло с предметом, а не <b>кто</b> это сделал. Исполнитель неизвестен, неважен или очевиден: <i>My bike <b>has been stolen</b>.</i></p>
<span class="formula">be в нужном времени + V3</span>
<p>Время показывает только <i>be</i>; смысловой глагол всегда в третьей форме.</p>
<h5>Все времена</h5>
<div class="tbl"><table><tr><th>Время</th><th>Пассив</th><th>Пример</th></tr>
<tr><td>Present Simple</td><td>am / is / are + V3</td><td><i>English <b>is spoken</b> here.</i></td></tr>
<tr><td>Present Continuous</td><td>am / is / are being + V3</td><td><i>The road <b>is being repaired</b>.</i></td></tr>
<tr><td>Present Perfect</td><td>have / has been + V3</td><td><i>The tickets <b>have been sold</b>.</i></td></tr>
<tr><td>Past Simple</td><td>was / were + V3</td><td><i>The bridge <b>was built</b> in 1900.</i></td></tr>
<tr><td>Past Continuous</td><td>was / were being + V3</td><td><i>We <b>were being watched</b>.</i></td></tr>
<tr><td>Past Perfect</td><td>had been + V3</td><td><i>The room <b>had been cleaned</b>.</i></td></tr>
<tr><td>will</td><td>will be + V3</td><td><i>You <b>will be met</b> at the airport.</i></td></tr>
<tr><td>Future Perfect</td><td>will have been + V3</td><td><i>It <b>will have been finished</b> by May.</i></td></tr>
<tr><td>be going to</td><td>am / is / are going to be + V3</td><td><i>The house <b>is going to be sold</b>.</i></td></tr>
<tr><td>модальные</td><td>can / must / should + be + V3</td><td><i>This <b>must be done</b> today.</i></td></tr>
<tr><td>модальные о прошлом</td><td>should / must + have been + V3</td><td><i>It <b>should have been sent</b> yesterday.</i></td></tr></table></div>
<h5>Детали</h5>
<ul>
<li>исполнителя называем через <b>by</b>, только если он важен: <i>The novel was written <b>by</b> Tolstoy.</i> Инструмент — через <b>with</b>: <i>cut <b>with</b> a knife</i>.</li>
<li>вопрос и отрицание строим по правилам <i>be</i>: <i><b>Has</b> it <b>been</b> paid? It <b>wasn’t</b> sent.</i></li>
<li>два дополнения: <i>They gave <b>me</b> a prize → <b>I was given</b> a prize.</i></li>
<li>после глаголов с -ing / to: <i>I hate <b>being told</b> what to do. He wants <b>to be promoted</b>.</i></li>
<li>«говорят, что…»: <i><b>It is said that</b> he is rich = He <b>is said to be</b> rich.</i></li>
</ul>
<p>Процесс и результат: <i>The road <b>is being</b> repaired</i> — ремонтируют сейчас; <i>The road <b>has been</b> repaired</i> — уже отремонтировали.</p>
<div class="note"><p><b>Частая ошибка</b> — пропустить <i>be</i>: <s>The letter sent yesterday</s> → <i>The letter <b>was sent</b> yesterday.</i> Глаголы без дополнения (<i>happen, arrive, die</i>) пассива не имеют: <s>It was happened</s>.</p></div>`,
    ex:[['The road is being repaired.','Ремонтируют прямо сейчас.'],['My car has been stolen!','Результат важен сейчас.'],['The results will be announced on Monday.','Объявят в понедельник.']],
    q:[
     {p:'The house ___ at the moment, so we’re staying with friends.',o:['is being painted','is painted','has painted'],a:0,w:'Процесс сейчас — <i>is being</i> + V3.'},
     {p:'Your order ___. It will arrive tomorrow.',o:['has been sent','has sent','was sending'],a:0,w:'Результат — <i>has been</i> + V3.'},
     {p:'This form must ___ in black ink.',o:['be completed','completed','be complete'],a:0,w:'Модальный + <i>be</i> + V3.'},
     {p:'A new hospital ___ (build) next year.',gap:['will be built'],w:'Будущее: <i>will be</i> + V3.'}
    ]},
   {id:'b2-reported',t:'Reported speech: questions & commands',d:'She asked if…, told me to…, reporting verbs',
    rule:`<p><b>Reported speech</b> (косвенная речь) — пересказ чужих слов. На B1 мы пересказывали утверждения; здесь — <b>вопросы, просьбы, приказы</b> и глаголы, которые передают смысл точнее, чем <i>said</i>.</p>
<h5>Вопросы</h5>
<p>Вопрос превращается в утверждение: <b>прямой порядок слов</b>, нет <i>do / does / did</i>, нет знака вопроса. Время сдвигается назад, как в обычной косвенной речи.</p>
<span class="formula">Wh-вопрос: asked + where / what / why… + подлежащее + глагол</span>
<span class="formula">вопрос «да / нет»: asked + if / whether + подлежащее + глагол</span>
<ul>
<li><i>“Where do you live?” → She asked where I <b>lived</b>.</i> (<s>where did I live</s>)</li>
<li><i>“Have you finished?” → He asked <b>if</b> I <b>had finished</b>.</i></li>
<li><i>“Who called?” → She asked who <b>had called</b>.</i> Если <i>who / what</i> — подлежащее, порядок и так прямой.</li>
</ul>
<h5>Просьбы и приказы</h5>
<span class="formula">tell / ask + кого-то + (not) to + V</span>
<p><i>“Please wait.” → She <b>asked me to wait</b>. “Don’t touch it!” → He <b>told us not to touch</b> it.</i> После <i>tell</i> всегда нужно «кому»: <s>He told to wait</s>.</p>
<h5>Глаголы пересказа</h5>
<div class="tbl"><table><tr><th>Модель</th><th>Глаголы</th><th>Пример</th></tr>
<tr><td>+ to V</td><td>agree, offer, promise, refuse, threaten</td><td><i>She <b>refused to help</b>.</i></td></tr>
<tr><td>+ кого-то + (not) to V</td><td>advise, ask, encourage, invite, remind, tell, warn</td><td><i>He <b>reminded me to call</b>.</i></td></tr>
<tr><td>+ V-ing</td><td>admit, deny, recommend, suggest</td><td><i>He <b>denied taking</b> it.</i></td></tr>
<tr><td>+ предлог + V-ing</td><td>apologise for, insist on, accuse sb of, blame sb for</td><td><i>She <b>apologised for being</b> late.</i></td></tr>
<tr><td>+ that</td><td>explain, complain, admit, suggest, insist</td><td><i>He <b>explained that</b> the shop was closed.</i></td></tr></table></div>
<p><b>suggest</b> не бывает с «кому + to»: <s>He suggested me to go</s> → <i>He suggested <b>going</b></i> или <i>He suggested <b>that I (should) go</b>.</i></p>
<div class="note"><p><b>Главная ошибка</b> — оставить вопросительный порядок: <s>I asked her what was her name</s> → <i>I asked her what <b>her name was</b>.</i></p></div>`,
    ex:[['“What time is it?” → She asked what time it was.','Прямой порядок слов.'],['“Don’t be late.” → Mum told me not to be late.','not to + V.'],['“I didn’t take it!” → He denied taking it.','deny + -ing.']],
    q:[
     {p:'She asked me where ___.',o:['I worked','did I work','do I work'],a:0,w:'Прямой порядок слов и сдвиг времени.'},
     {p:'He asked ___ I had a car.',o:['if','that','what'],a:0,w:'Вопрос «да / нет» — <i>if</i> / <i>whether</i>.'},
     {p:'The doctor told me ___ so much coffee.',o:['not to drink','don’t drink','to not drinking'],a:0,w:'Отрицательный приказ — <i>not to</i> + V.'},
     {p:'He suggested ___ (go) to the cinema.',gap:['going'],w:'<i>suggest</i> + -ing.'},
     {p:'She promised ___ me back.',o:['to call','calling','that call'],a:0,w:'<i>promise to do</i>.'}
    ]},
   {id:'b2-nondef',t:'Non-defining relative clauses',d:'My sister, who lives in Kazan, …',
    rule:`<p><b>Non-defining relative clause</b> (неопределительное придаточное) добавляет <b>дополнительную информацию</b> о человеке или предмете, который и так понятен. Без этой части предложение не теряет смысла. На письме она выделяется <b>запятыми</b>, в речи — паузами.</p>
<span class="formula">существительное, + who / which / whose / where / when + …, + продолжение</span>
<h5>Связующие слова</h5>
<div class="tbl"><table><tr><th>Слово</th><th>О чём</th><th>Пример</th></tr>
<tr><td>who</td><td>люди</td><td><i>My boss, <b>who</b> is from Italy, loves opera.</i></td></tr>
<tr><td>which</td><td>предметы, животные</td><td><i>The Hermitage, <b>which</b> I visited last year, is huge.</i></td></tr>
<tr><td>whose</td><td>чей</td><td><i>Anna, <b>whose</b> son is a doctor, lives next door.</i></td></tr>
<tr><td>where</td><td>место</td><td><i>Paris, <b>where</b> we first met, …</i></td></tr>
<tr><td>when</td><td>время</td><td><i>In 2020, <b>when</b> everyone stayed at home, …</i></td></tr>
<tr><td>whom</td><td>людей как дополнение (официально)</td><td><i>Mr Brown, <b>whom</b> you met yesterday, …</i></td></tr></table></div>
<h5>Чем отличается от определительного</h5>
<ul>
<li><b>that</b> здесь нельзя: <s>My car, that is red, …</s> → <i>My car, <b>which</b> is red, …</i></li>
<li>связующее слово <b>нельзя опустить</b>: <s>The film, I saw yesterday, was great</s> → <i>The film, <b>which</b> I saw yesterday, …</i></li>
<li>запятые меняют смысл: <i>My sister who lives in Kazan is a nurse</i> — сестёр несколько, говорю о той, что в Казани; <i>My sister, who lives in Kazan, is a nurse</i> — сестра одна.</li>
<li>после имён, <i>my mother</i>, уникальных объектов придаточное почти всегда неопределительное: <i>Moscow, which…</i></li>
</ul>
<h5>Which про всё предложение</h5>
<p><b>which</b> может относиться не к слову, а ко всей ситуации: <i>He passed the exam, <b>which</b> surprised everyone.</i> Здесь <s>what</s> и <s>that</s> невозможны.</p>
<h5>Количество и предлоги</h5>
<p><i>I have two brothers, <b>both of whom</b> live abroad. She bought ten books, <b>most of which</b> she never read.</i> В официальном стиле предлог стоит перед <i>which / whom</i>: <i>the hotel, <b>in which</b> we stayed</i>; в разговоре — в конце: <i>the hotel, which we stayed <b>in</b></i>.</p>
<div class="note"><p><b>Проверка:</b> закройте часть в запятых. Если предложение по-прежнему понятно — это неопределительное придаточное: запятые, без <i>that</i>, связку не опускаем.</p></div>`,
    ex:[['My brother, who lives in Canada, is a doctor.','Брат один, остальное — доп. информация.'],['Moscow, which is the capital of Russia, is huge.','Запятые обязательны.'],['She was late again, which annoyed me.','which относится ко всей ситуации.']],
    q:[
     {p:'Paris, ___ I visited last year, is beautiful.',o:['which','that','—'],a:0,w:'С запятыми — только <i>which</i>, и связку не опускаем.'},
     {p:'My boss, ___ name is Anna, is very kind.',o:['whose','who','which'],a:0,w:'«Чьё» имя — <i>whose</i>.'},
     {p:'He didn’t call me, ___ was strange.',o:['which','that','what'],a:0,w:'Про всю ситуацию — <i>which</i>.'},
     {p:'Which sentence is correct?',o:['My mother, who is a nurse, works nights.','My mother, that is a nurse, works nights.'],a:0,w:'После запятой <i>that</i> не используется.'}
    ]},
   {id:'b2-future',t:'Future Continuous & Future Perfect',d:'I’ll be working / I’ll have finished by…',
    rule:`<p>Кроме <i>will</i> и <i>going to</i>, у будущего есть ещё два «точных» времени. Оба привязаны к <b>определённому моменту</b> в будущем: что будет происходить в этот момент и что будет готово к нему.</p>
<h5>Future Continuous — буду в процессе</h5>
<span class="formula">will be + V-ing</span>
<ul>
<li>действие будет идти в определённый момент: <i>This time tomorrow I’<b>ll be flying</b> to Rome. At 8 we’<b>ll be having</b> dinner.</i></li>
<li>то, что и так случится по ходу событий: <i>I’<b>ll be seeing</b> Tom tomorrow — I can give him the book.</i></li>
<li>вежливо спросить о планах: <i><b>Will</b> you <b>be using</b> the car tonight?</i> — не давим, просто узнаём.</li>
</ul>
<h5>Future Perfect — будет сделано к моменту</h5>
<span class="formula">will have + V3</span>
<ul>
<li>действие закончится <b>к</b> моменту: <i>I’<b>ll have finished</b> the report <b>by</b> 5.</i></li>
<li>итог к будущей дате: <i>Next month we’<b>ll have been</b> married for ten years.</i></li>
<li>Future Perfect Continuous (<i>will have been + V-ing</i>) — сколько будет длиться к моменту: <i>By June I’<b>ll have been working</b> here for a year.</i></li>
</ul>
<h5>Формы</h5>
<div class="tbl"><table><tr><th></th><th>Future Continuous</th><th>Future Perfect</th></tr>
<tr><td>+</td><td><i>I’ll be working</i></td><td><i>I’ll have finished</i></td></tr>
<tr><td>−</td><td><i>I won’t be working</i></td><td><i>I won’t have finished</i></td></tr>
<tr><td>?</td><td><i>Will you be working?</i></td><td><i>Will you have finished?</i></td></tr></table></div>
<h5>Слова-подсказки</h5>
<p>Continuous: <i>this time tomorrow / next week, at 10 tomorrow, all day tomorrow</i>. Perfect: <b>by</b> + время (<i>by Friday, by 2030, by then</i>), <b>by the time</b> + Present Simple, <i>in two years’ time</i>.</p>
<p>После <i>by the time, when, before</i> — Present Simple, а не <i>will</i>: <i>By the time you <b>arrive</b></i> (<s>will arrive</s>), <i>we’ll have eaten.</i></p>
<div class="note"><p><b>Сравните:</b> <i>At 6 I’ll be cooking</i> — в 6 буду у плиты. <i>By 6 I’ll have cooked dinner</i> — к 6 ужин будет готов.</p></div>`,
    ex:[['This time tomorrow I’ll be lying on the beach.','В процессе в этот момент.'],['I’ll have finished the report by 5.','Закончу к пяти.'],['By the time you arrive, we’ll have eaten.','К твоему приходу уже поедим.']],
    q:[
     {p:'Don’t call at 8 — I ___ dinner.',o:['’ll be having','’ll have had','have'],a:0,w:'В процессе в этот момент — Future Continuous.'},
     {p:'By 2030, they ___ the new airport.',o:['will have built','will be building','build'],a:0,w:'<i>By</i> + момент — Future Perfect.'},
     {p:'___ you ___ the car tonight? I need it.',o:['Will … be using','Will … have used','Are … use'],a:0,w:'Вежливый вопрос о планах.'},
     {p:'By the end of the course, you ___ (learn) 500 new words.',gap:['will have learned','will have learnt','’ll have learned','’ll have learnt'],w:'К моменту — <i>will have</i> + V3.'}
    ]},
   {id:'b2-narr',t:'Narrative tenses',d:'Past Simple, Continuous, Perfect в рассказе',
    rule:`<p><b>Narrative tenses</b> — прошедшие времена, которыми рассказывают истории: что произошло, на каком фоне и что было до этого. Живой рассказ почти всегда сочетает несколько времён.</p>
<div class="tbl"><table><tr><th>Время</th><th>Формула</th><th>Роль в рассказе</th></tr>
<tr><td>Past Simple</td><td>V2 (-ed)</td><td>основные события по порядку: <i>I <b>opened</b> the door and <b>saw</b> a man.</i></td></tr>
<tr><td>Past Continuous</td><td>was / were + V-ing</td><td>фон, обстановка, прерванный процесс: <i>It <b>was raining</b>. I <b>was walking</b> home when…</i></td></tr>
<tr><td>Past Perfect</td><td>had + V3</td><td>что случилось раньше основного события: <i>The train <b>had</b> already <b>left</b>.</i></td></tr>
<tr><td>Past Perfect Continuous</td><td>had been + V-ing</td><td>длительный процесс до события, часто видны следы: <i>She <b>had been crying</b>.</i></td></tr></table></div>
<h5>Как сочетать</h5>
<ul>
<li>фон + событие: <i>While I <b>was cooking</b>, the phone <b>rang</b>.</i> Длинное действие — Continuous, короткое, которое его прервало, — Simple.</li>
<li>события подряд — все в Past Simple: <i>He <b>got up</b>, <b>had</b> a shower and <b>left</b>.</i></li>
<li>шаг назад: <i>When I <b>arrived</b>, the film <b>had started</b></i> — фильм начался до меня. Сравните: <i>When I arrived, the film <b>started</b></i> — начался, когда я пришла.</li>
<li>причина состояния: <i>I was tired because I <b>had been working</b> all day.</i></li>
</ul>
<h5>Связки рассказа</h5>
<p><i>when, while, as, as soon as, after, before, by the time</i>. Слова <i>already, just, never … before</i> часто подсказывают Past Perfect: <i>I <b>had never seen</b> snow <b>before</b>.</i></p>
<h5>Частые ошибки</h5>
<ul>
<li>Past Perfect не обязателен, если порядок и так ясен из <i>after / before</i>: <i>After he <b>left</b>, I <b>went</b> to bed</i> — верно.</li>
<li>глаголы состояния (<i>know, want, believe</i>) не ставим в Continuous: <s>I was knowing</s> → <i>I <b>knew</b></i>.</li>
<li>не «прыгаем» в настоящее посреди рассказа: <s>I opened the door and see a man</s>.</li>
</ul>
<div class="note"><p><b>Схема:</b> фон (Past Continuous) → событие (Past Simple) → что было до него (Past Perfect).</p></div>`,
    ex:[['It was raining and people were hurrying home.','Фон — Past Continuous.'],['Suddenly I saw a man who had lost his dog.','Событие + что было раньше.'],['She was exhausted because she had been working all night.','Длительный процесс до момента.']],
    q:[
     {p:'The sun ___ when we left the hotel.',o:['was shining','shone','had shone'],a:0,w:'Фон — Past Continuous.'},
     {p:'When I arrived, the meeting ___.',o:['had already started','already started','was already start'],a:0,w:'Случилось раньше — Past Perfect.'},
     {p:'His eyes were red because he ___.',o:['had been crying','cried','was cried'],a:0,w:'Длительно до момента, видны следы.'},
     {p:'I ___ (walk) home when I heard a strange noise.',gap:['was walking'],w:'Процесс, прерванный событием.'}
    ]},
   {id:'b2-usedto',t:'Used to / be used to / get used to',d:'Привычка в прошлом, быть привыкшим, привыкать',
    rule:`<p>Три похожих выражения с разным смыслом: <b>used to</b> — «раньше (бывало)», <b>be used to</b> — «привык», <b>get used to</b> — «привыкаю, привыкнуть». Отличаются тем, что стоит перед ними и после них.</p>
<div class="tbl"><table><tr><th>Конструкция</th><th>Значение</th><th>Пример</th></tr>
<tr><td>used to + V</td><td>раньше было, теперь нет</td><td><i>I <b>used to smoke</b>.</i></td></tr>
<tr><td>be used to + V-ing / сущ.</td><td>привык(ла), это нормально</td><td><i>I’<b>m used to getting</b> up early.</i></td></tr>
<tr><td>get used to + V-ing / сущ.</td><td>привыкаю, процесс</td><td><i>I’m <b>getting used to</b> the cold.</i></td></tr></table></div>
<h5>Used to — прошлые привычки и состояния</h5>
<ul>
<li>привычки: <i>We <b>used to go</b> to the sea every summer.</i></li>
<li>состояния: <i>There <b>used to be</b> a cinema here. She <b>used to have</b> long hair.</i></li>
<li>отрицание и вопрос — через <i>did</i>, и тогда <b>use</b> без -d: <i>I <b>didn’t use to</b> like coffee. <b>Did</b> you <b>use to</b> play football?</i></li>
<li>формы настоящего нет: <s>I use to get up early</s> → <i>I <b>usually</b> get up early.</i></li>
<li>с точным числом раз или сроком — Past Simple: <i>I <b>went</b> there three times</i> (<s>used to go three times</s>).</li>
</ul>
<p>Похоже работает <b>would</b>, но только для повторяющихся действий, не для состояний: <i>Every evening Grandpa <b>would tell</b> us stories</i>, но <s>I would have a dog</s>.</p>
<h5>Be used to / get used to</h5>
<p>Здесь <i>to</i> — предлог, поэтому дальше <b>-ing</b> или существительное: <s>I’m used to get up</s> → <i>I’m used to <b>getting</b> up.</i></p>
<p><i>be / get</i> меняются по временам: <i>I <b>wasn’t used to</b> the noise. You’<b>ll get used to</b> it. I’<b>ve got used to</b> working from home.</i></p>
<div class="note"><p><b>Проверка:</b> есть перед <i>used to</i> форма <i>be</i> или <i>get</i> — дальше -ing («привык»). Нет — дальше обычный глагол («раньше»).</p></div>`,
    ex:[['I used to live in a village.','Раньше жила.'],['I’m used to living in a big city.','Привыкла, мне нормально.'],['It took me a year to get used to the climate.','Процесс привыкания.']],
    q:[
     {p:'I ___ working at night now; it doesn’t bother me.',o:['am used to','used to','get used to'],a:0,w:'Состояние «привыкла» сейчас.'},
     {p:'It took me months to ___ driving on the left.',o:['get used to','used to','be use to'],a:0,w:'Процесс привыкания.'},
     {p:'She ___ live in Paris, but now she lives in Rome.',o:['used to','is used to','gets used to'],a:0,w:'Прошлое, которого больше нет.'},
     {p:'Are you used to ___ (wake) up early?',gap:['waking'],w:'После <i>be used to</i> — V-ing.'},
     {p:'I’ll never ___ to this cold weather.',o:['get used','used','be use'],a:0,w:'<i>get used to</i> + существительное.'}
    ]},
   {id:'b2-articles',t:'Articles: advanced',d:'Артикли с учреждениями, обобщениями, названиями',
    rule:`<p>На A1 мы разобрали основу: <i>a / an</i> — «какой-то, один из», <i>the</i> — «тот самый», без артикля — «вообще». На B1 — артикли с географическими названиями. На B2 добавляются случаи, где артикль зависит от <b>смысла</b> слова или от <b>типа названия</b>. Их проще всего запомнить группами.</p>
<h5>Учреждения: по назначению или здание</h5>
<p><i>school, university, hospital, prison, church, court</i> — <b>без артикля</b>, когда человек там по прямому назначению: учится, лечится, отбывает срок, молится. С <b>the</b> — когда речь о здании или конкретном месте.</p>
<ul>
<li><i>The kids are at <b>school</b>.</i> — учатся. <i>Mum went to <b>the school</b> to see the teacher.</i> — пришла в здание.</li>
<li><i>He’s in <b>hospital</b>.</i> — лечится. <i>I visited him in <b>the hospital</b>.</i> — навещала.</li>
<li>так же без артикля: <i>go to <b>bed</b>, go to <b>work</b>, at <b>home</b></i>.</li>
</ul>
<h5>Обобщения</h5>
<ul>
<li>о целом классе в разговоре — <b>мн. ч. без артикля</b>: <i><b>Tigers</b> are dangerous.</i></li>
<li><b>the + ед. ч.</b> — класс как вид, в научном стиле: <i><b>The tiger</b> is in danger. Who invented <b>the telephone</b>?</i> Так же инструменты: <i>play <b>the piano</b></i>.</li>
<li><b>the + прилагательное</b> = группа людей, глагол во мн. ч.: <i><b>the rich</b>, <b>the poor</b>, <b>the elderly</b>, <b>the unemployed</b></i>. Так же национальности: <i><b>the British</b>, <b>the French</b></i>.</li>
<li>абстрактные понятия вообще — без артикля: <i><b>Life</b> is short. <b>History</b> teaches us…</i> Уточнённые — с <i>the</i>: <i><b>the</b> history <b>of</b> Russia, <b>the</b> life I want</i>.</li>
</ul>
<h5>Названия</h5>
<p>С <b>the</b>: гостиницы, кинотеатры, театры, музеи, галереи, большинство газет: <i>the Hilton, the Odeon, the Bolshoi, the Louvre, the Tate, the Times, the Guardian</i>. Без артикля — журналы и названия с ’s: <i>Vogue, McDonald’s, Harrods</i>.</p>
<h5>Еда, болезни, транспорт</h5>
<ul>
<li>приёмы пищи — без артикля: <i>have <b>breakfast / lunch / dinner</b></i>; с прилагательным — <i><b>a</b> late breakfast</i>; конкретный — <i><b>The</b> dinner was great.</i></li>
<li>болезни — обычно без артикля: <i>flu</i> (разг. и <i>the flu</i>), <i>diabetes, cancer</i>; мелкие недомогания — с <i>a</i>: <i><b>a</b> cold, <b>a</b> headache, <b>a</b> sore throat</i>.</li>
<li>транспорт с <b>by</b> — без артикля: <i>by bus, by car, by train</i>, а также <i>on foot</i>; но <i>in <b>my</b> car, on <b>the</b> 8.15 train</i>.</li>
</ul>
<div class="note"><p><b>Главный вопрос:</b> говорим о <b>функции или явлении вообще</b> — артикля нет; о <b>конкретном</b> месте, предмете, группе — <i>the</i>.</p></div>`,
    ex:[['Money doesn’t buy happiness.','Абстракции в общем смысле — без артикля.'],['We had lunch and then went to the Bolshoi.','Приём пищи — без артикля, театр — с the.'],['He’s in hospital. / I went to the hospital to visit him.','Лечится — без; пришла как посетитель — the.'],['The government should do more to help the poor.','the + прилагательное — группа людей.'],['We stayed at the Ritz and went to work by taxi.','Гостиница — с the; by + транспорт — без артикля.']],
    q:[
     {p:'I’m really interested in ___ history.',o:['—','the','a'],a:0,w:'В общем смысле — без артикля.'},
     {p:'My grandmother is in ___ hospital. She broke her leg.',o:['—','the','a'],a:0,w:'Лечится, то есть по назначению — без артикля.'},
     {p:'Let’s meet outside ___ Bolshoi Theatre.',o:['the','—','a'],a:0,w:'Театры — с <i>the</i>.'},
     {p:'We had ___ lunch in a small café.',o:['—','the','a'],a:0,w:'Приём пищи в общем смысле — без артикля.'},
     {p:'Life is often hard for ___ unemployed.',o:['the','—','an'],a:0,w:'<i>the</i> + прилагательное — группа людей.'},
     {p:'I usually go to work by ___ (bus).',gap:['bus'],w:'<i>by</i> + транспорт — без артикля.'}
    ]},
   {id:'b2-contrast',t:'Contrast linkers',d:'although, despite, in spite of, however',
    rule:`<p><b>Contrast linkers</b> — связки, которые выражают противопоставление или уступку: «хотя», «несмотря на», «однако». Главное — понять, <b>что идёт после</b> связки: целое предложение, существительное или новое предложение.</p>
<div class="tbl"><table><tr><th>Связка</th><th>Что дальше</th><th>Пример</th></tr>
<tr><td>although / though / even though</td><td>предложение (подлежащее + глагол)</td><td><i><b>Although</b> it was cold, we went out.</i></td></tr>
<tr><td>despite / in spite of</td><td>существительное, местоимение или V-ing</td><td><i><b>Despite</b> the cold, … <b>In spite of being</b> tired, …</i></td></tr>
<tr><td>despite the fact that</td><td>предложение</td><td><i><b>Despite the fact that</b> it was cold, …</i></td></tr>
<tr><td>however / nevertheless</td><td>новое предложение, после — запятая</td><td><i>It was cold. <b>However</b>, we went out.</i></td></tr>
<tr><td>but / yet</td><td>вторая часть того же предложения</td><td><i>It was cold, <b>but</b> we went out.</i></td></tr>
<tr><td>while / whereas</td><td>сравнение двух фактов</td><td><i>I like tea, <b>whereas</b> my sister prefers coffee.</i></td></tr></table></div>
<h5>Тонкости</h5>
<ul>
<li><b>even though</b> сильнее, чем <i>although</i>: «хотя и, несмотря на то что». <b>though</b> — разговорный вариант; он может стоять и в конце: <i>It was cold. We went out, <b>though</b>.</i></li>
<li><b>however</b> можно поставить в середину, между запятыми: <i>The hotel, <b>however</b>, was excellent.</i></li>
<li><b>nevertheless</b> — более официальный синоним <i>however</i>.</li>
<li><i>although</i> и <i>but</i> вместе не ставим: <s>Although it was cold, but we went out.</s></li>
</ul>
<h5>Частые ошибки</h5>
<ul>
<li><s>despite of</s> — правильно <i>despite</i> или <i>in spite <b>of</b></i>.</li>
<li><s>Despite it was cold</s> → <i><b>Although</b> it was cold</i> или <i>Despite <b>the cold</b></i>.</li>
<li><s>However it was cold, we went out</s> — <i>however</i> не соединяет две части одного предложения.</li>
</ul>
<div class="note"><p><b>Проверка:</b> после связки есть подлежащее с глаголом? Тогда <i>although</i>. Только существительное или -ing? Тогда <i>despite / in spite of</i>.</p></div>`,
    ex:[['Although it was cold, we went swimming.','Дальше целое предложение.'],['Despite the cold, we went swimming.','Дальше существительное.'],['It was cold. However, we went swimming.','Новое предложение.']],
    q:[
     {p:'___ he was ill, he went to work.',o:['Although','Despite','However'],a:0,w:'Дальше целое предложение — <i>although</i>.'},
     {p:'___ the traffic, we arrived on time.',o:['In spite of','Although','Even though'],a:0,w:'Дальше существительное — <i>in spite of</i> / <i>despite</i>.'},
     {p:'The hotel was expensive. ___, it was worth it.',o:['However','Although','Despite'],a:0,w:'Начало нового предложения — <i>However</i>.'},
     {p:'She passed the exam despite ___ (not / study) much.',gap:['not studying'],w:'<i>despite</i> + V-ing.'}
    ]},
   {id:'b2-causative',t:'Causatives',d:'have something done; make / let / get someone do',
    rule:`<p><b>Causatives</b> — конструкции, где мы не делаем действие сами, а <b>поручаем, заставляем, разрешаем</b> или <b>уговариваем</b> кого-то другого.</p>
<h5>have / get something done — нам что-то сделали</h5>
<span class="formula">have / get + предмет + V3</span>
<ul>
<li>услуга, обычно платная: <i>I <b>had my hair cut</b>. We’re <b>getting the kitchen painted</b>.</i> Сравните: <i>I cut my hair</i> — подстриглась сама.</li>
<li>неприятность, которая с нами случилась: <i>She <b>had her bag stolen</b>.</i></li>
<li><i>have</i> меняется по временам, как обычный глагол: <i>I’<b>m having</b> my car repaired. I’<b>ve had</b> my eyes tested. I need to <b>have</b> my passport renewed.</i> Вопрос — с <i>do</i>: <i>Where <b>do</b> you <b>have</b> your hair cut?</i></li>
<li><i>get</i> чуть разговорнее: <i>I must <b>get</b> this <b>fixed</b>.</i></li>
</ul>
<h5>make / let / have / get someone do</h5>
<div class="tbl"><table><tr><th>Конструкция</th><th>Значение</th><th>Пример</th></tr>
<tr><td>make sb do</td><td>заставить</td><td><i>My parents <b>made me practise</b> the piano.</i></td></tr>
<tr><td>let sb do</td><td>разрешить</td><td><i>My boss <b>let me leave</b> early.</i></td></tr>
<tr><td>have sb do</td><td>поручить (обычно по работе)</td><td><i>I’ll <b>have</b> my assistant <b>call</b> you.</i></td></tr>
<tr><td>get sb to do</td><td>уговорить, добиться</td><td><i>I <b>got</b> my brother <b>to help</b> me.</i></td></tr></table></div>
<h5>Частые ошибки</h5>
<ul>
<li>после <i>make / let / have sb</i> — глагол <b>без to</b>: <s>made me to wait</s> → <i>made me wait</i>. После <i>get sb</i> — <b>с to</b>.</li>
<li>в пассиве у <i>make</i> появляется <i>to</i>: <i>I <b>was made to wait</b>.</i> У <i>let</i> пассива нет — говорим <i>I <b>was allowed to</b> leave.</i></li>
<li>порядок слов — предмет <b>перед</b> V3: <s>I had cut my hair</s> (это Past Perfect, «я сама подстригла») → <i>I had <b>my hair cut</b>.</i></li>
</ul>
<div class="note"><p><b>Запомните:</b> <i>have sth done</i> — предмет + V3; <i>make / let / have sb do</i> — человек + глагол без to; <i>get sb to do</i> — единственный с <i>to</i>.</p></div>`,
    ex:[['I had my hair cut yesterday.','Подстригли в парикмахерской.'],['We’re getting the kitchen painted.','Нам красят кухню.'],['My parents made me practise the piano.','Заставляли.'],['I got my brother to help me.','Уговорила брата.']],
    q:[
     {p:'I need to ___ my car repaired.',o:['have','make','let'],a:0,w:'Работу делает мастер — <i>have something done</i>.'},
     {p:'My boss let me ___ early.',o:['leave','to leave','leaving'],a:0,w:'<i>let</i> + V без <i>to</i>.'},
     {p:'She got her friend ___ her move house.',o:['to help','help','helped'],a:0,w:'<i>get sb to do</i>.'},
     {p:'We had our windows ___ (clean) last week.',gap:['cleaned'],w:'have + предмет + V3.'}
    ]}
  ]},
 {id:'c1',lab:[-42,0,'end'],code:'C1',band:'c',camp:'Штурмовой лагерь',name:'Продвинутый',en:'Advanced',hours:[700,800],x:460,y:222,
  cando:'Выражаю мысли бегло и точно, гибко использую язык в работе и учёбе, понимаю подтекст.',
  vocab:['Политика, экономика, этика','Академическая лексика','Идиомы и устойчивые выражения','Оттенки значения: синонимы','Формальный и деловой регистр','Продвинутые коллокации'],
  topics:[
   {id:'c1-inversion',t:'Inversion',d:'Never have I…, Not only… but also, Hardly had…'},
   {id:'c1-cleft',t:'Cleft sentences',d:'What I need is…, It was Tom who…'},
   {id:'c1-imppass',t:'Impersonal passive',d:'It is said that…, He is believed to…'},
   {id:'c1-participle',t:'Participle clauses',d:'Having finished, she left. Built in 1900, …'},
   {id:'c1-modals',t:'Advanced modals',d:'needn’t have, should have, would rather'},
   {id:'c1-hypo',t:'Hypothetical meaning',d:'It’s time…, as if, supposing'},
   {id:'c1-ellipsis',t:'Ellipsis & substitution',d:'I hope so, So do I, if not'},
   {id:'c1-emphasis',t:'Emphasis',d:'I do like it, the very…, whatever'},
   {id:'c1-subj',t:'Subjunctive',d:'I suggest that he be…, It’s essential that…'}
  ]},
 {id:'c2',lab:[42,0,'start'],code:'C2',band:'c',camp:'Вершина',name:'В совершенстве',en:'Proficiency',hours:[1000,1200],x:520,y:112,
  cando:'Понимаю практически всё, выражаюсь спонтанно и точно, различаю тонкие оттенки смысла.',
  vocab:['Нюансы и коннотации','Редкие идиомы и пословицы','Профессиональная лексика','Стилистика и регистр','Игра слов и юмор'],
  topics:[
   {id:'c2-fronting',t:'Fronting & advanced inversion',d:'Little did they know…, So tired was she…'},
   {id:'c2-nominal',t:'Nominalisation',d:'Сжатый академический стиль: the decision to…'},
   {id:'c2-hedging',t:'Hedging',d:'Осторожные формулировки: it would appear that…'},
   {id:'c2-discourse',t:'Discourse markers',d:'admittedly, by the same token, be that as it may'},
   {id:'c2-register',t:'Register & style',d:'Формальный и разговорный регистр'},
   {id:'c2-verbpatterns',t:'Complex verb patterns',d:'Тонкие различия в управлении глаголов'}
  ]}
];
