// A2 lessons, part 2.
// q: {p, o, a, w} — choose; {p, gap, w} — type the answer.
const A2_LESSONS_B = {
 'a2-comp': {
  rule: `<p><b>Сравнительная степень</b> (comparative) — «больше, дешевле, интереснее»: сравниваем <b>два</b> предмета, после неё ставим <i>than</i> («чем»). <b>Превосходная степень</b> (superlative) — «самый»: выбираем <b>один из группы</b>, перед ней ставим <i>the</i>.</p>
<h5>Когда используем</h5>
<ul>
<li>сравниваем двоих: <i>The train is <b>cheaper than</b> the plane.</i> — Поезд дешевле самолёта.</li>
<li>выбираем лучшего из многих: <i>It’s <b>the oldest</b> building <b>in</b> the city.</i> После превосходной степени место — с <i>in</i>, группа — с <i>of</i>: <i>the best <b>of</b> all</i>.</li>
</ul>
<h5>Как образовать</h5>
<span class="formula">короткие: -er / the -est · длинные: more / the most</span>
<div class="tbl"><table><tr><th>Прилагательное</th><th>Сравнительная</th><th>Превосходная</th></tr>
<tr><td>1 слог: <i>cheap</i></td><td><i>cheap<b>er</b></i></td><td><i>the cheap<b>est</b></i></td></tr>
<tr><td>на -e: <i>nice</i></td><td><i>nice<b>r</b></i></td><td><i>the nice<b>st</b></i></td></tr>
<tr><td>гласная + согласная: <i>big</i></td><td><i>bi<b>gger</b></i></td><td><i>the bi<b>ggest</b></i></td></tr>
<tr><td>2 слога на -y: <i>happy</i></td><td><i>happ<b>ier</b></i></td><td><i>the happ<b>iest</b></i></td></tr>
<tr><td>2 слога и больше: <i>expensive</i></td><td><i><b>more</b> expensive</i></td><td><i>the <b>most</b> expensive</i></td></tr>
<tr><td>исключение: <i>good</i></td><td><i>better</i></td><td><i>the best</i></td></tr>
<tr><td>исключение: <i>bad</i></td><td><i>worse</i></td><td><i>the worst</i></td></tr>
<tr><td>исключение: <i>far</i></td><td><i>farther / further</i></td><td><i>the farthest / furthest</i></td></tr></table></div>
<h5>Правописание</h5>
<ul>
<li>одна гласная + одна согласная → согласная удваивается: <i>hot → hotter, thin → thinner</i>;</li>
<li>согласная + <i>y</i> → <i>-ier / -iest</i>: <i>easy → easier, busy → the busiest</i>;</li>
<li>некоторые двусложные (<i>quiet, clever, simple</i>) бывают в обоих вариантах: <i>quieter</i> или <i>more quiet</i>.</li>
</ul>
<h5>Полезное</h5>
<p>Усилить сравнение: <i><b>much</b> cheaper, <b>a bit</b> older</i>. Сравнить в обратную сторону: <i><b>less</b> expensive</i> — менее дорогой.</p>
<h5>Частые ошибки</h5>
<ul>
<li><s>more cheaper</s>, <s>the most best</s> — нельзя смешивать оба способа;</li>
<li><s>bigger that</s>, <s>bigger then</s> — правильно <i>than</i>;</li>
<li><s>the tallest of the city</s> — правильно <i>in the city</i>.</li>
</ul>
<div class="note"><p><b>Как выбрать:</b> посчитайте слоги. Один слог — <i>-er / -est</i>, три и больше — <i>more / most</i>, два — смотрите на <i>-y</i>.</p></div>`,
  ex: [['The train is cheaper than the plane.', 'Поезд дешевле самолёта.'], ['This is the most expensive restaurant in town.', 'Это самый дорогой ресторан в городе.'], ['My English is better now than last year.', 'Мой английский сейчас лучше, чем в прошлом году.'], ['Today is hotter than yesterday.', 'Сегодня жарче, чем вчера.'], ['It was the worst day of my life.', 'Это был худший день в моей жизни.']],
  q: [
   { p: 'This hotel is ___ than the one we stayed in last year.', o: ['more cheap', 'cheaper', 'cheapest'], a: 1, w: '<i>cheap</i> — короткое слово, сравниваем два отеля: <i>cheaper than</i>.' },
   { p: 'It was ___ film I’ve ever seen.', o: ['the most boring', 'the more boring', 'most boring'], a: 0, w: '«Самый» из всех — превосходная степень с <i>the most</i>.' },
   { p: 'I still have a cold, and today I feel ___ than yesterday.', o: ['bad', 'worse', 'worst'], a: 1, w: '<i>bad</i> — исключение: <i>worse</i> («хуже»), а <i>worst</i> — «самый плохой».' },
   { p: 'Kazan is ___ city I know.', o: ['the most beautiful', 'the beautifullest', 'more beautiful'], a: 0, w: '<i>beautiful</i> — длинное слово: <i>the most beautiful</i>.' },
   { p: 'He is the tallest boy ___ his class.', o: ['in', 'of', 'than'], a: 0, w: 'После превосходной степени место или коллектив — с <i>in</i>.' },
   { p: 'My new flat is ___ (big) than my old one.', gap: ['bigger'], w: '<i>big</i> — короткое слово, согласная удваивается: <i>bigger</i>.' }
  ]
 },
 'a2-tooenough': {
  rule: `<p><b>Too</b> — «слишком», больше, чем нужно. <b>Enough</b> — «достаточно», столько, сколько нужно. <b>Not … enough</b> — «недостаточно», меньше, чем нужно.</p>
<h5>Too</h5>
<span class="formula">too + прилагательное / наречие</span>
<p>Почти всегда это проблема: <i>The jacket is <b>too</b> small.</i> (Не налезает.) <i>You’re driving <b>too</b> fast.</i></p>
<p>С существительными — «слишком много»:</p>
<ul>
<li><i>too much</i> + неисчисляемое: <i>too much sugar, too much noise</i>;</li>
<li><i>too many</i> + исчисляемое во мн. числе: <i>too many people, too many cars</i>.</li>
</ul>
<h5>Enough: порядок слов</h5>
<span class="formula">прилагательное + enough · enough + существительное</span>
<div class="tbl"><table><tr><th>С чем</th><th>Где enough</th><th>Пример</th></tr>
<tr><td>прилагательное</td><td>после</td><td><i>old <b>enough</b>, warm <b>enough</b></i></td></tr>
<tr><td>наречие</td><td>после</td><td><i>fast <b>enough</b>, well <b>enough</b></i></td></tr>
<tr><td>существительное</td><td>перед</td><td><i><b>enough</b> time, <b>enough</b> chairs</i></td></tr></table></div>
<p>Отрицание: <i>The room <b>isn’t</b> big <b>enough</b>. We <b>don’t</b> have <b>enough</b> money.</i></p>
<h5>Что идёт дальше</h5>
<ul>
<li><i>to</i> + глагол — «чтобы»: <i>It’s too cold <b>to swim</b>. He’s old enough <b>to drive</b>.</i></li>
<li><i>for</i> + кто: <i>This bag is too heavy <b>for me</b>. Is there enough food <b>for everyone</b>?</i></li>
</ul>
<h5>Too или very?</h5>
<p><i>very hot</i> — просто «очень горячо», пить можно. <i>too hot</i> — «так горячо, что нельзя»: <i>The tea is <b>too</b> hot <b>to drink</b>.</i></p>
<h5>Частые ошибки</h5>
<ul>
<li><s>enough big</s> → <i>big enough</i>;</li>
<li><s>too much people</s> → <i>too many people</i>;</li>
<li><s>This dress is too beautiful</s>, если вы хвалите, — нужно <i>very / really beautiful</i>.</li>
</ul>
<div class="note"><p><b>Запомните картинку:</b> <i>too</i> всегда <b>перед</b> словом, <i>enough</i> — <b>после</b> прилагательного, но <b>перед</b> существительным.</p></div>`,
  ex: [['This suitcase is too heavy to carry.', 'Этот чемодан слишком тяжёлый, чтобы его нести.'], ['We don’t have enough time for lunch.', 'У нас недостаточно времени на обед.'], ['Is the water warm enough to swim?', 'Вода достаточно тёплая, чтобы купаться?'], ['There’s too much salt in this soup.', 'В этом супе слишком много соли.'], ['You aren’t speaking loudly enough.', 'Ты говоришь недостаточно громко.']],
  q: [
   { p: 'This coffee is ___ hot to drink. I’ll wait a minute.', o: ['too', 'enough', 'very'], a: 0, w: 'Так горячо, что пить нельзя, — <i>too hot to drink</i>.' },
   { p: 'He can’t drive yet. He isn’t ___ to get a licence.', o: ['enough old', 'old enough', 'too old'], a: 1, w: 'С прилагательным <i>enough</i> ставим после: <i>old enough</i>.' },
   { p: 'We haven’t got ___ to buy a new car.', o: ['money enough', 'enough money', 'too money'], a: 1, w: 'С существительным <i>enough</i> ставим перед: <i>enough money</i>.' },
   { p: 'Don’t eat ___ sweets — it’s bad for your teeth.', o: ['too many', 'too much', 'enough too'], a: 0, w: '<i>sweets</i> можно посчитать — <i>too many</i>.' },
   { p: 'This box is too heavy ___ me. Can you help?', o: ['for', 'to', 'of'], a: 0, w: '«Для кого» — <i>for</i>: <i>too heavy for me</i>.' },
   { p: 'There are ___ many people here. Let’s go somewhere else.', gap: ['too'], w: '«Слишком много» людей — <i>too many people</i>.' }
  ]
 },
 'a2-intens': {
  rule: `<p><b>Усилители</b> (intensifiers) — слова, которые делают прилагательное или наречие сильнее или слабее: «немного», «довольно», «очень», «крайне». Они стоят <b>перед</b> прилагательным.</p>
<h5>Шкала силы</h5>
<span class="formula">a bit → quite / pretty → very / really → extremely</span>
<div class="tbl"><table><tr><th>Слово</th><th>Значение</th><th>Пример</th></tr>
<tr><td><i>a bit</i></td><td>немного (обычно о неприятном)</td><td><i>a bit tired, a bit expensive</i></td></tr>
<tr><td><i>quite</i></td><td>довольно</td><td><i>quite good, quite far</i></td></tr>
<tr><td><i>pretty</i></td><td>довольно (разговорное)</td><td><i>pretty easy</i></td></tr>
<tr><td><i>very / really</i></td><td>очень</td><td><i>very cold, really nice</i></td></tr>
<tr><td><i>extremely</i></td><td>крайне, чрезвычайно</td><td><i>extremely dangerous</i></td></tr></table></div>
<h5>Сильные прилагательные</h5>
<p>Некоторые прилагательные уже значат «очень»: <i>amazing</i> = очень хороший. С ними <i>very</i> и <i>extremely</i> не ставят — только <b>absolutely</b> или <b>really</b>.</p>
<div class="tbl"><table><tr><th>Обычное (very)</th><th>Сильное (absolutely)</th></tr>
<tr><td><i>very good</i></td><td><i>absolutely amazing / fantastic</i></td></tr>
<tr><td><i>very bad</i></td><td><i>absolutely terrible / awful</i></td></tr>
<tr><td><i>very cold / hot</i></td><td><i>absolutely freezing / boiling</i></td></tr>
<tr><td><i>very tired</i></td><td><i>absolutely exhausted</i></td></tr>
<tr><td><i>very big / small</i></td><td><i>absolutely huge / tiny</i></td></tr>
<tr><td><i>very tasty</i></td><td><i>absolutely delicious</i></td></tr></table></div>
<h5>Порядок слов</h5>
<ul>
<li>с артиклем: <i>a <b>very</b> nice day, a <b>really</b> good film</i>, но <i><b>quite</b> a nice day</i> — <i>quite</i> стоит перед <i>a</i>;</li>
<li>с глаголом можно <i>really</i> (перед глаголом) или <i>very much</i> (в конце): <i>I <b>really</b> like it. I like it <b>very much</b>.</i></li>
</ul>
<h5>Частые ошибки</h5>
<ul>
<li><s>very delicious</s>, <s>very amazing</s> → <i>absolutely / really delicious</i>;</li>
<li><s>absolutely good</s> → <i>very good</i> (<i>absolutely</i> только с сильными);</li>
<li><s>I very like it</s> → <i>I really like it</i>.</li>
</ul>
<div class="note"><p><b>Универсальный вариант:</b> <i>really</i> подходит и к обычным, и к сильным прилагательным, и к глаголам. Сомневаетесь — говорите <i>really</i>.</p></div>`,
  ex: [['The hotel was really nice, but a bit noisy.', 'Отель был очень хороший, но немного шумный.'], ['I was absolutely exhausted after the flight.', 'После перелёта я был совершенно без сил.'], ['The exam was pretty easy.', 'Экзамен был довольно лёгкий.'], ['It’s quite a long way to the station.', 'До вокзала довольно далеко.'], ['This cake is absolutely delicious!', 'Этот торт просто восхитительный!']],
  q: [
   { p: 'The concert was ___ amazing!', o: ['very', 'absolutely', 'a bit'], a: 1, w: '<i>amazing</i> — сильное прилагательное, с ним <i>absolutely</i>, а не <i>very</i>.' },
   { p: 'I ___ like this song.', o: ['really', 'very', 'extremely'], a: 0, w: 'Перед глаголом из этих слов можно только <i>really</i>.' },
   { p: 'It’s ___ cold today — wear a warm coat.', o: ['extremely', 'absolutely', 'enough'], a: 0, w: '<i>cold</i> — обычное прилагательное, усиливаем через <i>extremely</i>; <i>absolutely</i> — только для сильных.' },
   { p: 'It was ___ nice evening.', o: ['quite a', 'a quite', 'quite'], a: 0, w: '<i>quite</i> стоит перед артиклем: <i>quite a nice evening</i>.' },
   { p: 'I’m ___ tired. I think I’ll go to bed early.', o: ['a bit', 'absolutely', 'a bit of'], a: 0, w: '«Немного устал» — <i>a bit tired</i>; <i>absolutely</i> с обычным <i>tired</i> не ставят.' },
   { p: 'This exam was ___ (очень) difficult.', gap: ['very', 'really'], w: '«Очень» — <i>very</i> или <i>really</i>.' }
  ]
 },
 'a2-count': {
  rule: `<p><b>Исчисляемые</b> существительные можно посчитать по штукам: <i>a chair — two chairs, an apple — five apples</i>. <b>Неисчисляемые</b> — нельзя: <i>water, money, bread, music</i>. У них нет <i>a / an</i> и нет множественного числа, а глагол после них — в единственном: <i>The money <b>is</b> on the table.</i></p>
<h5>Что с чем сочетается</h5>
<div class="tbl"><table><tr><th></th><th>Исчисляемые</th><th>Неисчисляемые</th></tr>
<tr><td>a / an</td><td><i>a cup</i></td><td>— (<s>a water</s>)</td></tr>
<tr><td>мн. число</td><td><i>cups</i></td><td>— (<s>breads</s>)</td></tr>
<tr><td>some / any</td><td><i>some cups</i></td><td><i>some water</i></td></tr>
<tr><td>много</td><td><i>many cups</i></td><td><i>much water</i></td></tr>
<tr><td>a lot of</td><td><i>a lot of cups</i></td><td><i>a lot of water</i></td></tr>
<tr><td>немного</td><td><i>a few cups</i></td><td><i>a little water</i></td></tr>
<tr><td>сколько?</td><td><i>How many cups?</i></td><td><i>How much water?</i></td></tr></table></div>
<h5>Неисчисляемые-ловушки</h5>
<p>По-русски их можно посчитать, а по-английски нет: <i>advice</i> (совет), <i>news</i> (новость), <i>information</i>, <i>furniture</i> (мебель), <i>luggage</i> (багаж), <i>work</i> (работа), <i>homework</i>, <i>money</i>, <i>hair</i> (волосы на голове). Чтобы посчитать, добавляем «единицу»: <i><b>a piece of</b> advice, <b>a cup of</b> coffee, <b>a bottle of</b> water, <b>a loaf of</b> bread, <b>a kilo of</b> apples</i>.</p>
<h5>Some и any</h5>
<span class="formula">some — в утверждениях · any — в вопросах и отрицаниях</span>
<p><i>There’s <b>some</b> milk. Is there <b>any</b> milk? There isn’t <b>any</b> milk.</i> В просьбах и предложениях — тоже <i>some</i>: <i>Would you like <b>some</b> tea? Can I have <b>some</b> water?</i></p>
<h5>Much, many, a lot of</h5>
<p><i>much</i> и <i>many</i> чаще в вопросах и отрицаниях: <i>How much money? I don’t have many friends.</i> В утверждениях обычно говорят <i>a lot of</i>: <i>She has <b>a lot of</b> books.</i></p>
<h5>Частые ошибки</h5>
<ul>
<li><s>an advice</s>, <s>advices</s> → <i>some advice, a piece of advice</i>;</li>
<li><s>informations</s>, <s>furnitures</s> → <i>information, furniture</i>;</li>
<li><s>The news are good</s> → <i>The news <b>is</b> good.</i></li>
</ul>
<div class="note"><p><b>Проверка:</b> можно ли сказать «одна, две, три…»? Если да — <i>many, a few, How many</i>. Если нет — <i>much, a little, How much</i>.</p></div>`,
  ex: [['Can I have some water, please?', 'Можно мне воды, пожалуйста?'], ['We didn’t take much luggage.', 'Мы не взяли много багажа.'], ['How many people work in your office?', 'Сколько человек работает в твоём офисе?'], ['Let me give you a piece of advice.', 'Позволь дать тебе один совет.'], ['There are a few apples and a little cheese in the fridge.', 'В холодильнике есть несколько яблок и немного сыра.']],
  q: [
   { p: 'Can you give me some ___ about hotels in Rome?', o: ['advice', 'advices', 'an advice'], a: 0, w: '<i>advice</i> неисчисляемое: без <i>a</i> и без <i>-s</i>.' },
   { p: 'There isn’t ___ milk in the fridge.', o: ['any', 'some', 'many'], a: 0, w: 'В отрицании — <i>any</i>; <i>many</i> с неисчисляемым <i>milk</i> нельзя.' },
   { p: 'How ___ cups of coffee do you drink a day?', o: ['many', 'much', 'lot'], a: 0, w: '<i>cups</i> можно посчитать — <i>how many</i>.' },
   { p: 'The news ___ really good today.', o: ['is', 'are', 'were'], a: 0, w: '<i>news</i> неисчисляемое, глагол в единственном числе: <i>is</i>.' },
   { p: 'Can I have ___ sugar in my tea?', o: ['a little', 'a few', 'many'], a: 0, w: '<i>sugar</i> неисчисляемое — <i>a little</i>.' },
   { p: 'I’ve got a ___ of work this week.', gap: ['lot'], w: '<i>a lot of</i> — «много», подходит к любым существительным.' }
  ]
 },
 'a2-somebody': {
  rule: `<p>Слова «кто-то, что-то, где-то, никто, ничего, везде» собираются из двух частей, как конструктор.</p>
<span class="formula">some- / any- / no- / every- + -body (-one) · -thing · -where</span>
<div class="tbl"><table><tr><th></th><th>люди: -body / -one</th><th>вещи: -thing</th><th>места: -where</th></tr>
<tr><td><b>some-</b></td><td><i>somebody</i> — кто-то</td><td><i>something</i> — что-то</td><td><i>somewhere</i> — где-то, куда-то</td></tr>
<tr><td><b>any-</b></td><td><i>anybody</i> — кто-нибудь</td><td><i>anything</i> — что-нибудь</td><td><i>anywhere</i> — где-нибудь</td></tr>
<tr><td><b>no-</b></td><td><i>nobody</i> — никто</td><td><i>nothing</i> — ничего</td><td><i>nowhere</i> — нигде, никуда</td></tr>
<tr><td><b>every-</b></td><td><i>everybody</i> — все</td><td><i>everything</i> — всё</td><td><i>everywhere</i> — везде</td></tr></table></div>
<p><i>-body</i> и <i>-one</i> значат одно и то же: <i>somebody = someone, nobody = no one</i> (пишется раздельно).</p>
<h5>Когда что используем</h5>
<ul>
<li><b>some-</b> — в утверждениях и в просьбах, предложениях: <i><b>Somebody</b> called you. Would you like <b>something</b> to drink?</i></li>
<li><b>any-</b> — в вопросах и после <i>not</i>: <i>Did you see <b>anything</b>? I don’t know <b>anybody</b> here.</i> В утверждении <i>any-</i> значит «любой»: <i><b>Anybody</b> can do it.</i> — Любой может это сделать.</li>
<li><b>no-</b> — «никто, ничего, нигде», глагол при этом утвердительный: <i><b>Nobody</b> knows. I have <b>nothing</b> to say.</i></li>
<li><b>every-</b> — «все, всё, везде»: <i><b>Everything</b> is fine.</i></li>
</ul>
<h5>Грамматика</h5>
<ul>
<li>после всех этих слов глагол в <b>единственном</b> числе: <i>Everybody <b>is</b> ready. Nobody <b>likes</b> it.</i></li>
<li>прилагательное и <i>else</i> («ещё, другой») ставим <b>после</b>: <i>something <b>nice</b>, somewhere <b>warm</b>, somebody <b>else</b></i>.</li>
</ul>
<h5>Только одно отрицание</h5>
<p>В русском «Я <b>никого не</b> знаю» — два отрицания. В английском — одно: либо <i>I <b>don’t</b> know <b>anybody</b></i>, либо <i>I know <b>nobody</b></i>. Вариант <s>I don’t know nobody</s> — ошибка.</p>
<div class="note"><p><b>Подсказка:</b> если в предложении уже есть <i>not / n’t</i>, берите <i>any-</i>. Если отрицания нет, а нужно «никто, ничего» — берите <i>no-</i>.</p></div>`,
  ex: [['There’s somebody at the door.', 'Там кто-то у двери.'], ['I didn’t buy anything at the market.', 'Я ничего не купил на рынке.'], ['Everything is ready for the party.', 'Всё готово к вечеринке.'], ['Nobody knows the answer.', 'Никто не знает ответа.'], ['Let’s go somewhere warm this winter.', 'Давай поедем куда-нибудь, где тепло, этой зимой.']],
  q: [
   { p: 'I can’t find my keys ___.', o: ['anywhere', 'somewhere', 'nowhere'], a: 0, w: 'В отрицании (<i>can’t</i>) — <i>anywhere</i>; <i>nowhere</i> дало бы двойное отрицание.' },
   { p: '___ is here. Let’s start the meeting.', o: ['Everybody', 'Anybody', 'Nobody'], a: 0, w: 'Все пришли — <i>everybody</i>, глагол в единственном числе.' },
   { p: 'I didn’t say ___.', o: ['anything', 'nothing', 'anybody'], a: 0, w: 'После <i>didn’t</i> — <i>anything</i>; <i>nothing</i> дало бы двойное отрицание.' },
   { p: 'Everybody ___ tired after the long walk.', o: ['was', 'were', 'are'], a: 0, w: 'После <i>everybody</i> глагол в единственном числе: <i>was</i>.' },
   { p: 'I’m hungry. Let’s eat ___.', o: ['something tasty', 'tasty something', 'anything tasty'], a: 0, w: 'Утверждение — <i>something</i>, прилагательное ставим после: <i>something tasty</i>.' },
   { p: 'Is there ___ (кто-нибудь) at home?', gap: ['anybody', 'anyone'], w: 'В вопросе — <i>anybody</i> или <i>anyone</i>.' }
  ]
 },
 'a2-freq': {
  rule: `<p><b>Наречия частоты</b> (adverbs of frequency) отвечают на вопрос <i>How often?</i> — «Как часто?». Чаще всего их используют с Present Simple — для привычек и распорядка.</p>
<h5>Шкала</h5>
<div class="tbl"><table><tr><th>Наречие</th><th>Перевод</th><th>Примерно</th></tr>
<tr><td><i>always</i></td><td>всегда</td><td>100%</td></tr>
<tr><td><i>usually</i></td><td>обычно</td><td>90%</td></tr>
<tr><td><i>often</i></td><td>часто</td><td>70%</td></tr>
<tr><td><i>sometimes</i></td><td>иногда</td><td>50%</td></tr>
<tr><td><i>rarely / hardly ever</i></td><td>редко / почти никогда</td><td>5–10%</td></tr>
<tr><td><i>never</i></td><td>никогда</td><td>0%</td></tr></table></div>
<h5>Место в предложении</h5>
<span class="formula">перед смысловым глаголом · после be</span>
<ul>
<li><b>перед</b> смысловым глаголом: <i>I <b>often</b> cook at home. She <b>usually</b> walks to work.</i></li>
<li><b>после</b> <i>am / is / are / was / were</i>: <i>She is <b>always</b> busy. They were <b>never</b> late.</i></li>
<li><b>между</b> вспомогательным и смысловым глаголом: <i>I don’t <b>usually</b> drive. Do you <b>often</b> travel? I can <b>never</b> remember his name.</i></li>
<li><i>sometimes</i> и <i>usually</i> можно поставить и в начало: <i><b>Sometimes</b> I work from home.</i></li>
</ul>
<h5>Never и ever</h5>
<p><i>never</i> уже отрицательное — <i>don’t</i> не нужен: <i>I <b>never</b> eat meat.</i> В вопросах «когда-нибудь» — <i>ever</i>: <i>Do you <b>ever</b> go to the theatre?</i></p>
<h5>Выражения частоты</h5>
<p><i>every day / week, once a week</i> (раз в неделю), <i>twice a month</i> (дважды в месяц), <i>three times a year, on Mondays</i> — эти выражения ставим <b>в конец</b>: <i>I go swimming <b>twice a week</b>.</i></p>
<h5>Частые ошибки</h5>
<ul>
<li><s>I go often to the gym</s> → <i>I <b>often</b> go to the gym</i>;</li>
<li><s>She always is late</s> → <i>She is <b>always</b> late</i>;</li>
<li><s>I don’t never eat fish</s> → <i>I <b>never</b> eat fish</i>.</li>
</ul>
<div class="note"><p><b>Главное правило:</b> одно слово частоты — в середину (перед глаголом, но после <i>be</i>), выражение из нескольких слов — в конец.</p></div>`,
  ex: [['I usually get up at seven.', 'Я обычно встаю в семь.'], ['He is never late for work.', 'Он никогда не опаздывает на работу.'], ['We hardly ever eat out.', 'Мы почти никогда не едим в кафе.'], ['I don’t often watch TV.', 'Я нечасто смотрю телевизор.'], ['She visits her parents once a month.', 'Она навещает родителей раз в месяц.']],
  q: [
   { p: 'He ___ coffee in the morning.', o: ['always drinks', 'drinks always', 'always drink'], a: 0, w: 'Наречие — перед смысловым глаголом, а у <i>he</i> глагол с <i>-s</i>.' },
   { p: 'We ___ go to the cinema — maybe once a year.', o: ['hardly ever', 'usually', 'always'], a: 0, w: 'Раз в год — это «почти никогда», <i>hardly ever</i>.' },
   { p: '___ do you go to the gym? — Twice a week.', o: ['How often', 'How many', 'How long'], a: 0, w: 'Спрашиваем о частоте — <i>How often</i>.' },
   { p: 'My boss ___.', o: ['is often angry', 'often is angry', 'is angry often'], a: 0, w: 'С глаголом <i>be</i> наречие стоит после него: <i>is often</i>.' },
   { p: 'Do you ___ eat sushi?', o: ['ever', 'never', 'once a week'], a: 0, w: 'В вопросе «когда-нибудь» — <i>ever</i>.' },
   { p: 'I ___ (никогда не) eat fish.', gap: ['never'], w: '<i>never</i> перед глаголом, без <i>don’t</i>.' }
  ]
 },
 'a2-adv': {
  rule: `<p><b>Наречие образа действия</b> (adverb of manner) отвечает на вопрос «как?» и описывает действие. <b>Прилагательное</b> отвечает на вопрос «какой?» и описывает предмет или человека: <i>a <b>careful</b> driver</i> — <i>he drives <b>carefully</b></i>.</p>
<h5>Как образовать</h5>
<span class="formula">прилагательное + -ly: slow → slowly, quiet → quietly</span>
<ul>
<li>согласная + <i>-y</i> → <i>-ily</i>: <i>easy → easily, happy → happily</i>;</li>
<li><i>-le</i> → <i>-ly</i>: <i>gentle → gently, terrible → terribly</i>;</li>
<li><i>-ic</i> → <i>-ically</i>: <i>automatic → automatically</i>;</li>
<li><i>-ll</i> → <i>-lly</i>: <i>full → fully</i>.</li>
</ul>
<h5>Исключения</h5>
<div class="tbl"><table><tr><th>Прилагательное</th><th>Наречие</th><th>Пример</th></tr>
<tr><td><i>good</i></td><td><i><b>well</b></i></td><td><i>She sings <b>well</b>.</i></td></tr>
<tr><td><i>fast</i></td><td><i>fast</i></td><td><i>He runs <b>fast</b>.</i></td></tr>
<tr><td><i>hard</i></td><td><i>hard</i></td><td><i>They work <b>hard</b>.</i></td></tr>
<tr><td><i>late</i></td><td><i>late</i></td><td><i>I got up <b>late</b>.</i></td></tr>
<tr><td><i>early</i></td><td><i>early</i></td><td><i>We left <b>early</b>.</i></td></tr></table></div>
<p><b>Ловушки:</b> <i>hardly</i> — это не «усердно», а «едва, почти не»: <i>I can <b>hardly</b> hear you.</i> <i>lately</i> — «в последнее время», а не «поздно».</p>
<p>Слова <i>friendly, lovely, lonely, silly</i> — это прилагательные, хотя и на <i>-ly</i>. Наречия от них нет, говорят <i>in a friendly way</i>.</p>
<h5>Порядок слов</h5>
<p>Наречие ставим после глагола или после дополнения, но <b>не между</b> глаголом и дополнением: <i>She speaks English <b>well</b></i>, а не <s>She speaks well English</s>.</p>
<h5>Когда нужно прилагательное</h5>
<p>После <i>be, look, feel, sound, taste, smell, seem</i> описываем не действие, а состояние — поэтому прилагательное: <i>You look <b>happy</b>. It tastes <b>good</b>. I feel <b>bad</b>.</i> (Не <s>looks happily</s>.)</p>
<p>Отдельный случай: <i>I’m <b>well</b></i> — «я здоров», здесь <i>well</i> — прилагательное о самочувствии.</p>
<div class="note"><p><b>Проверка вопросом:</b> «какой?» — прилагательное (<i>quick, good</i>), «как?» — наречие (<i>quickly, well</i>).</p></div>`,
  ex: [['Please speak slowly.', 'Пожалуйста, говорите медленно.'], ['She plays the guitar really well.', 'Она очень хорошо играет на гитаре.'], ['I worked hard all week.', 'Я усердно работал всю неделю.'], ['The children played quietly in their room.', 'Дети тихо играли в своей комнате.'], ['This soup smells good.', 'Этот суп хорошо пахнет.']],
  q: [
   { p: 'Please drive ___. The road is wet.', o: ['carefully', 'careful', 'carefuly'], a: 0, w: 'Как вести машину? — наречие <i>carefully</i> (<i>careful</i> + <i>-ly</i>).' },
   { p: 'She speaks English very ___.', o: ['well', 'good', 'goodly'], a: 0, w: 'Наречие от <i>good</i> — <i>well</i>.' },
   { p: 'He works ___ — ten hours a day.', o: ['hard', 'hardly', 'hardy'], a: 0, w: '«Усердно» — <i>hard</i>; <i>hardly</i> значит «почти не».' },
   { p: 'You look ___ today. Did something good happen?', o: ['happy', 'happily', 'happyly'], a: 0, w: 'После <i>look</i> — прилагательное: <i>look happy</i>.' },
   { p: 'The bus was late, so I got to work ___.', o: ['late', 'lately', 'latly'], a: 0, w: '«Поздно» — <i>late</i>; <i>lately</i> значит «в последнее время».' },
   { p: 'The test was easy. I did it ___ (easy).', gap: ['easily'], w: '<i>easy</i> → <i>easily</i>: <i>y</i> меняется на <i>i</i>.' }
  ]
 },
 'a2-must': {
  rule: `<p><b>Must</b> и <b>have to</b> значат «нужно, должен». После обоих — глагол в начальной форме. Разница — откуда идёт необходимость и как строятся формы.</p>
<h5>Когда используем</h5>
<ul>
<li><b>must</b> — необходимость идёт <b>от говорящего</b> («я сам считаю, что надо»), а также письменные правила и инструкции: <i>I <b>must</b> call my mum. You <b>must</b> see this film! Passengers <b>must</b> wear seat belts.</i></li>
<li><b>have to</b> — так требуют <b>обстоятельства</b>, работа, закон, расписание: <i>I <b>have to</b> wear a uniform at work. We <b>have to</b> leave at six — the train is at seven.</i> В разговоре <i>have to</i> встречается чаще.</li>
</ul>
<h5>Формы по лицам</h5>
<p><i>must</i> не меняется, а <i>have to</i> меняется, как обычный глагол <i>have</i>:</p>
<div class="tbl"><table><tr><th>Кто</th><th>must</th><th>have to</th></tr>
<tr><td>I</td><td><i>I must go</i></td><td><i>I have to go</i></td></tr>
<tr><td>you</td><td><i>you must go</i></td><td><i>you have to go</i></td></tr>
<tr><td>he</td><td><i>he must go</i></td><td><i>he <b>has</b> to go</i></td></tr>
<tr><td>she</td><td><i>she must go</i></td><td><i>she <b>has</b> to go</i></td></tr>
<tr><td>it</td><td><i>it must go</i></td><td><i>it <b>has</b> to go</i></td></tr>
<tr><td>we</td><td><i>we must go</i></td><td><i>we have to go</i></td></tr>
<tr><td>they</td><td><i>they must go</i></td><td><i>they have to go</i></td></tr></table></div>
<h5>Все формы</h5>
<div class="tbl"><table><tr><th></th><th>must</th><th>have to</th></tr>
<tr><td>Отрицание</td><td><i>You <b>mustn’t</b> smoke.</i> — нельзя</td><td><i>You <b>don’t have to</b> come.</i> — не обязательно; <i>She <b>doesn’t have to</b> work.</i></td></tr>
<tr><td>Вопрос</td><td><i>Must I…?</i> — редко, официально</td><td><i><b>Do</b> I have to…? <b>Does</b> she have to…?</i></td></tr>
<tr><td>Прошлое</td><td>нет формы → <i>had to</i></td><td><i>I <b>had to</b> wait. Did you have to…?</i></td></tr>
<tr><td>Будущее</td><td>нет формы → <i>will have to</i></td><td><i>I’ll <b>have to</b> work on Saturday.</i></td></tr></table></div>
<h5>Отрицания значат разное</h5>
<p><i>mustn’t</i> — «<b>нельзя</b>», запрет: <i>You mustn’t park here.</i> <i>don’t have to</i> — «<b>не нужно</b>, можно не делать»: <i>You don’t have to pay — it’s free.</i></p>
<h5>Частые ошибки</h5>
<ul>
<li><s>I must to go</s> → <i>I must go</i>;</li>
<li><s>She have to</s> → <i>She <b>has</b> to</i>;</li>
<li><s>I musted</s> → <i>I <b>had to</b></i>;</li>
<li><s>Have you to work?</s> → <i><b>Do</b> you have to work?</i></li>
</ul>
<div class="note"><p><b>Запомните пару:</b> <i>mustn’t</i> = «запрещено», <i>don’t have to</i> = «не обязательно». Перепутать — значит сказать совсем другое.</p></div>`,
  ex: [['I have to get up early tomorrow.', 'Мне завтра нужно рано вставать.'], ['You mustn’t smoke here.', 'Здесь нельзя курить.'], ['We don’t have to pay — it’s free.', 'Нам не нужно платить — это бесплатно.'], ['She had to take a taxi because she missed the bus.', 'Ей пришлось взять такси, потому что она опоздала на автобус.'], ['Does he have to work on Saturdays?', 'Ему нужно работать по субботам?']],
  q: [
   { p: 'I couldn’t come to the party. I ___ work late yesterday.', o: ['had to', 'must', 'have to'], a: 0, w: 'В прошлом — только <i>had to</i>.' },
   { p: '___ she have to wear a uniform at work?', o: ['Does', 'Do', 'Must'], a: 0, w: 'Вопрос с <i>have to</i> — через <i>does</i> для <i>she</i>.' },
   { p: 'You ___ use your phone during the exam. It’s not allowed.', o: ['mustn’t', 'don’t have to', 'must'], a: 0, w: 'Запрет, «нельзя» — <i>mustn’t</i>.' },
   { p: 'It’s Sunday tomorrow, so I ___ get up early.', o: ['don’t have to', 'mustn’t', 'haven’t to'], a: 0, w: '«Не нужно, можно не вставать» — <i>don’t have to</i>.' },
   { p: 'The shop is closed now. We’ll ___ come back tomorrow.', o: ['have to', 'must', 'had to'], a: 0, w: 'У <i>must</i> нет будущего времени — <i>will have to</i>.' },
   { p: 'My brother ___ (have to) get up at five for work.', gap: ['has to'], w: '<i>My brother</i> = he, поэтому <i>has to</i>.' }
  ]
 },
 'a2-should': {
  rule: `<p><b>Should</b> — «стоит, следует, лучше бы». Так дают совет и говорят, что правильно. <b>Could</b> — «мог бы, можно было бы»: так мягко предлагают вариант и вежливо просят.</p>
<h5>Should: когда используем</h5>
<ul>
<li>совет: <i>You <b>should</b> see a doctor.</i> — Тебе стоит сходить к врачу.</li>
<li>мнение, что правильно: <i>People <b>shouldn’t</b> drive so fast here.</i></li>
<li>просьба о совете: <i><b>Should</b> I call him? What <b>should</b> I wear?</i></li>
</ul>
<h5>Формы should</h5>
<span class="formula">should / shouldn’t + глагол (без to, без -s)</span>
<p>Форма одна для всех лиц: <i>I / you / he / she / it / we / they <b>should</b> go</i>.</p>
<div class="tbl"><table><tr><th>Утверждение</th><th>Отрицание</th><th>Вопрос</th><th>Краткий ответ</th></tr>
<tr><td><i>You should rest.</i></td><td><i>You shouldn’t work so much.</i></td><td><i>Should I stay?</i></td><td><i>Yes, you should. / No, you shouldn’t.</i></td></tr></table></div>
<p>Мягкий совет часто начинают с <i>I think</i>: <i>I think you should rest.</i> Несогласие — <i>I don’t think you should…</i> (<i>I think you shouldn’t…</i> тоже правильно, но звучит резче).</p>
<h5>Could: когда используем</h5>
<ul>
<li>предложение, вариант без давления: <i>We <b>could</b> go to the cinema tonight.</i> — Можем сходить в кино.</li>
<li>вежливая просьба: <i><b>Could</b> you open the window, please?</i> — вежливее, чем <i>Can you…?</i></li>
<li>умение в прошлом (вы уже знаете): <i>I <b>could</b> swim when I was five.</i></li>
</ul>
<h5>Насколько сильно</h5>
<div class="tbl"><table><tr><th>Слово</th><th>Смысл</th></tr>
<tr><td><i>could</i></td><td>один из вариантов, решай сам</td></tr>
<tr><td><i>should</i></td><td>советую, так будет правильно</td></tr>
<tr><td><i>must / have to</i></td><td>обязательно, другого выхода нет</td></tr></table></div>
<h5>Частые ошибки</h5>
<ul>
<li><s>You should to go</s>, <s>She shoulds go</s> → <i>She should go</i>;</li>
<li><s>Do I should…?</s>, <s>You don’t should</s> → <i>Should I…? You shouldn’t</i>.</li>
</ul>
<div class="note"><p><b>Should</b> и <b>could</b> — модальные глаголы: сами строят вопрос и отрицание, без <i>do</i>, и не меняются по лицам.</p></div>`,
  ex: [['You should try the local food.', 'Тебе стоит попробовать местную еду.'], ['We could take a taxi if it rains.', 'Если пойдёт дождь, можем взять такси.'], ['Could you help me with my bag, please?', 'Не могли бы вы помочь мне с сумкой?'], ['I don’t think you should buy that phone.', 'Не думаю, что тебе стоит покупать этот телефон.'], ['What should I say to her?', 'Что мне ей сказать?']],
  q: [
   { p: 'You’ve got a temperature. You ___ see a doctor.', o: ['should', 'should to', 'could to'], a: 0, w: 'Совет — <i>should</i>, и после него без <i>to</i>.' },
   { p: 'You ___ eat so much sugar. It’s bad for you.', o: ['shouldn’t', 'don’t should', 'not should'], a: 0, w: 'Отрицание — <i>shouldn’t</i>, без <i>do</i>.' },
   { p: 'I don’t know what to do this weekend. — We ___ go to the lake, if you like.', o: ['could', 'must', 'have to'], a: 0, w: 'Мягкое предложение, вариант — <i>could</i>.' },
   { p: 'She ___ go to bed earlier. She always looks tired.', o: ['should', 'shoulds', 'should to'], a: 0, w: '<i>should</i> не меняется по лицам: <i>she should go</i>.' },
   { p: 'Should I bring anything? — No, you ___.', o: ['shouldn’t', 'don’t', 'not should'], a: 0, w: 'Краткий ответ повторяет модальный глагол: <i>No, you shouldn’t.</i>' },
   { p: '___ I take an umbrella? — Yes, it’s going to rain.', gap: ['Should', 'should'], w: 'Просим совета — вопрос с <i>Should</i> в начале.' }
  ]
 },
 'a2-objpr': {
  rule: `<p>У английских местоимений две формы. <b>Подлежащее</b> (subject) — тот, кто действует: <i>I, he, she…</i> <b>Объектная форма</b> (object) — тот, на кого направлено действие: «меня, мне, его, ему, с ним». В русском это падежи, в английском — одна форма на все.</p>
<h5>Все формы</h5>
<div class="tbl"><table><tr><th>Подлежащее</th><th>Объект</th><th>Пример</th></tr>
<tr><td><i>I</i></td><td><i><b>me</b></i></td><td><i>Call <b>me</b> tomorrow.</i></td></tr>
<tr><td><i>you</i></td><td><i><b>you</b></i></td><td><i>I’ll help <b>you</b>.</i></td></tr>
<tr><td><i>he</i></td><td><i><b>him</b></i></td><td><i>I know <b>him</b>.</i></td></tr>
<tr><td><i>she</i></td><td><i><b>her</b></i></td><td><i>Tell <b>her</b> the news.</i></td></tr>
<tr><td><i>it</i></td><td><i><b>it</b></i></td><td><i>I like <b>it</b>.</i></td></tr>
<tr><td><i>we</i></td><td><i><b>us</b></i></td><td><i>Wait for <b>us</b>!</i></td></tr>
<tr><td><i>they</i></td><td><i><b>them</b></i></td><td><i>I see <b>them</b> every day.</i></td></tr></table></div>
<h5>Где стоит объектная форма</h5>
<ul>
<li><b>после глагола</b>: <i>I love <b>her</b>. She called <b>us</b>.</i></li>
<li><b>после предлога</b>: <i>with <b>me</b>, for <b>them</b>, about <b>him</b>, to <b>us</b></i>.</li>
<li><b>в коротких ответах</b> и после <i>than</i>: <i>Who’s there? — <b>Me</b>. I’m hungry. — <b>Me</b> too. She’s taller than <b>me</b>.</i></li>
</ul>
<h5>It или them</h5>
<p><i>it</i> — один предмет или животное, <i>them</i> — несколько предметов <b>и</b> людей: <i>Where are my keys? I can’t find <b>them</b>.</i> Обратите внимание: <i>glasses, jeans, trousers</i> — множественное число, значит <i>them</i>.</p>
<h5>Два дополнения</h5>
<p><i>Give <b>me</b> the book.</i> — Если вещь тоже местоимение, нужен предлог: <i>Give <b>it to me</b>.</i> (не <s>Give me it</s> в аккуратной речи).</p>
<h5>Частые ошибки</h5>
<ul>
<li><s>I love she</s>, <s>for they</s> → <i>I love <b>her</b></i>, <i>for <b>them</b></i>;</li>
<li><s>Me and Anna went…</s> — в роли подлежащего правильнее <i>Anna and <b>I</b> went…</i>;</li>
<li>не путайте с притяжательными (<i>my, his, her, our, their</i>) — они стоят перед существительным: <i>I know <b>him</b></i>, но <i>I know <b>his</b> wife</i>.</li>
</ul>
<div class="note"><p><b>Проверка:</b> если по-русски слово стоит в любом падеже, кроме именительного (меня, мне, его, ей, нас, им), — нужна объектная форма.</p></div>`,
  ex: [['Can you help me, please?', 'Можете мне помочь, пожалуйста?'], ['I bought these flowers for her.', 'Я купил эти цветы для неё.'], ['Our neighbours are nice. We often talk to them.', 'Наши соседи милые. Мы часто с ними разговариваем.'], ['This is my new phone. Do you like it?', 'Это мой новый телефон. Тебе нравится?'], ['Come to the cinema with us!', 'Пойдём с нами в кино!']],
  q: [
   { p: 'This present is for ___.', o: ['her', 'she', 'hers'], a: 0, w: 'После предлога <i>for</i> — объектная форма <i>her</i>.' },
   { p: 'Where are my glasses? I can’t find ___.', o: ['them', 'it', 'they'], a: 0, w: '<i>glasses</i> — множественное число, после глагола — <i>them</i>.' },
   { p: 'Our parents often visit ___ at weekends.', o: ['us', 'we', 'our'], a: 0, w: 'После глагола <i>visit</i> — объектная форма <i>us</i>.' },
   { p: 'I’m tired. — ___ too.', o: ['Me', 'I', 'My'], a: 0, w: 'В коротком ответе — <i>Me too</i>.' },
   { p: 'This is my brother. I live with ___ and ___ wife.', o: ['him / his', 'he / his', 'him / him'], a: 0, w: 'После предлога — <i>him</i>, перед существительным — притяжательное <i>his</i>.' },
   { p: 'I know that man. I work with ___.', gap: ['him'], w: 'После предлога <i>with</i> — <i>him</i>.' }
  ]
 },
 'a2-preptime': {
  rule: `<p>Три главных предлога времени — <b>at, on, in</b>. Выбор зависит от «размера» времени: от точного момента к большому отрезку.</p>
<span class="formula">at — точное время · on — день, дата · in — месяц, год, сезон, часть дня</span>
<h5>Что с чем</h5>
<div class="tbl"><table><tr><th>Предлог</th><th>Когда</th><th>Примеры</th></tr>
<tr><td><b>at</b></td><td>время на часах, праздники, устойчивые выражения</td><td><i>at 7 o’clock, at half past six, at noon, at midnight, at night, at the weekend, at Christmas, at the moment</i></td></tr>
<tr><td><b>on</b></td><td>дни недели, даты, конкретный день</td><td><i>on Monday, on 5 May, on my birthday, on New Year’s Day, on Friday evening</i></td></tr>
<tr><td><b>in</b></td><td>месяцы, годы, века, сезоны, части дня</td><td><i>in July, in 2020, in the 21st century, in summer, in the morning / afternoon / evening</i></td></tr></table></div>
<h5>Тонкие места</h5>
<ul>
<li><i><b>in</b> the morning</i>, но <i><b>at</b> night</i>;</li>
<li>если назван день, берём <i>on</i>, даже с частью дня: <i><b>on</b> Monday morning, <b>on</b> Sunday evening</i>;</li>
<li><i>at the weekend</i> — британский вариант, <i>on the weekend</i> — американский;</li>
<li><i>in</i> + период = «через»: <i>The film starts <b>in</b> ten minutes. I’ll be back <b>in</b> two weeks.</i></li>
</ul>
<h5>Без предлога</h5>
<p>Со словами <i>this, next, last, every</i> и с <i>today, tomorrow, yesterday, tonight</i> предлог не ставим: <i>See you <b>next</b> week. I saw him <b>yesterday</b>. We meet <b>every</b> Friday.</i></p>
<h5>Ещё полезные</h5>
<ul>
<li><i>ago</i> — «назад», стоит после периода: <i>two days <b>ago</b></i>;</li>
<li><i>for</i> — «в течение»: <i>for three hours</i>;</li>
<li><i>from … to / until</i> — «с … до»: <i>from 9 to 5</i>.</li>
</ul>
<h5>Частые ошибки</h5>
<ul>
<li><s>in Monday</s> → <i>on Monday</i>;</li>
<li><s>at the morning</s> → <i>in the morning</i>;</li>
<li><s>on next week</s>, <s>in last year</s> → <i>next week, last year</i>.</li>
</ul>
<div class="note"><p><b>Схема-пирамида:</b> <i>at</i> — точка (час), <i>on</i> — день, <i>in</i> — всё, что больше дня. Слова <i>this, next, last, every</i> «съедают» предлог.</p></div>`,
  ex: [['The meeting is at half past nine.', 'Встреча в половине десятого.'], ['We’re flying to Rome on 15 June.', 'Мы летим в Рим 15 июня.'], ['I usually go skiing in winter.', 'Зимой я обычно катаюсь на лыжах.'], ['I can’t sleep at night.', 'Я не могу спать по ночам.'], ['We moved to Kazan two years ago.', 'Мы переехали в Казань два года назад.']],
  q: [
   { p: 'The meeting starts ___ 10:30.', o: ['at', 'on', 'in'], a: 0, w: 'Время на часах — <i>at</i>.' },
   { p: 'We usually go to the sea ___ summer.', o: ['in', 'on', 'at'], a: 0, w: 'Времена года — <i>in</i>.' },
   { p: 'See you ___ Friday evening!', o: ['on', 'in', 'at'], a: 0, w: 'Если назван день, даже с частью дня, — <i>on</i>.' },
   { p: 'I’m going to London ___ next month.', o: ['—', 'in', 'on'], a: 0, w: 'Со словом <i>next</i> предлог не нужен: <i>next month</i>.' },
   { p: 'I don’t like driving ___ night.', o: ['at', 'in', 'on'], a: 0, w: 'Запомните: <i>in the morning</i>, но <i>at night</i>.' },
   { p: 'My son was born ___ 2015.', gap: ['in'], w: 'Годы — <i>in</i>.' }
  ]
 },
 'a2-zeroart': {
  rule: `<p><b>Нулевой артикль</b> (zero article) — это когда перед существительным <b>нет ни a / an, ни the</b>. Обычно так бывает, когда мы говорим о чём-то <b>вообще</b>, а также с именами, названиями и в устойчивых выражениях.</p>
<h5>Когда артикль не нужен</h5>
<ul>
<li><b>Мн. число и неисчисляемые в общем смысле</b> — «вообще, все такие»: <i>I like <b>dogs</b>. <b>Music</b> makes me happy. <b>Coffee</b> is expensive.</i> Но если речь о конкретном — <i>the</i>: <i>I like <b>the</b> dogs next door. <b>The</b> coffee here is great.</i></li>
<li><b>Имена, большинство стран, городов, улиц</b>: <i>Anna, Russia, France, Moscow, London, Oxford Street, Red Square</i>. (Исключения с <i>the</i>: <i>the USA, the UK, the Netherlands</i>.)</li>
<li><b>Приёмы пищи</b>: <i>have <b>breakfast</b> / <b>lunch</b> / <b>dinner</b></i>. <b>Дни, месяцы, годы</b>: <i>on <b>Monday</b>, in <b>May</b>, in <b>2025</b></i>.</li>
<li><b>Языки и школьные предметы</b>: <i>She speaks <b>English</b>. I’m good at <b>maths</b>.</i> (Но <i><b>the</b> English language</i>.)</li>
<li><b>Виды спорта и игры</b>: <i>play <b>football</b>, <b>tennis</b>, <b>chess</b></i>. (Сравните: музыкальные инструменты — с <i>the</i>: <i>play <b>the</b> piano</i>.)</li>
</ul>
<h5>Устойчивые выражения</h5>
<ul>
<li><i>at <b>home</b>, go <b>home</b>, at <b>work</b>, go to <b>work</b>, go to <b>bed</b>, at <b>night</b></i>;</li>
<li>транспорт с <i>by</i>: <i>by <b>bus</b>, by <b>car</b>, by <b>train</b>, by <b>plane</b></i> (но <i>on foot</i> — пешком).</li>
</ul>
<h5>School, hospital, prison, church</h5>
<p>Если идём туда <b>по прямому назначению</b> — учиться, лечиться, сидеть, молиться, — артикля нет. Если просто в здание по другому делу — <i>the</i>.</p>
<ul>
<li><i>My son goes to <b>school</b>.</i> — Он ученик. / <i>I went to <b>the</b> school for a meeting with his teacher.</i> — Я пошла в здание школы.</li>
<li><i>He’s in <b>hospital</b>.</i> — Он лежит в больнице. / <i>I visited him in <b>the</b> hospital.</i></li>
<li><i>He was in <b>prison</b> for two years.</i> — Он сидел в тюрьме.</li>
</ul>
<h5>Шпаргалка</h5>
<div class="tbl"><table><tr><th></th><th>Смысл</th><th>Пример</th></tr>
<tr><td><b>a / an</b></td><td>один из многих, какой-то, новый</td><td><i>I saw <b>a</b> film.</i></td></tr>
<tr><td><b>the</b></td><td>тот самый, конкретный, известный</td><td><i><b>The</b> film was great.</i></td></tr>
<tr><td><b>без артикля</b></td><td>вообще, в целом; имена; устойчивые выражения</td><td><i>I love <b>films</b>. I’m at <b>home</b>.</i></td></tr></table></div>
<h5>Частые ошибки</h5>
<ul>
<li><s>The life is beautiful</s> → <i>Life is beautiful</i>;</li>
<li><s>I go to the bed</s>, <s>by the bus</s> → <i>go to bed, by bus</i>;</li>
<li><s>I play the football</s> → <i>I play football</i>.</li>
</ul>
<div class="note"><p><b>Как проверить:</b> если по-русски можно добавить «вообще» или «в целом» — артикль не нужен: <i>I like cats</i> = «Я люблю кошек (вообще)».</p></div>`,
  ex: [['Dogs are very friendly animals.', 'Собаки — очень дружелюбные животные.'], ['She goes to work by bus.', 'Она ездит на работу на автобусе.'], ['We usually have dinner at seven.', 'Обычно мы ужинаем в семь.'], ['He speaks Spanish and plays football.', 'Он говорит по-испански и играет в футбол.'], ['My grandfather is in hospital.', 'Мой дедушка лежит в больнице.']],
  q: [
   { p: 'I love ___ cats. They’re so cute.', o: ['the', 'a', '—'], a: 2, w: 'Говорим о кошках вообще — без артикля.' },
   { p: 'She goes to work ___ bus.', o: ['by', 'by the', 'on a'], a: 0, w: 'Транспорт с <i>by</i> — без артикля: <i>by bus</i>.' },
   { p: 'We have ___ lunch at one o’clock.', o: ['the', 'a', '—'], a: 2, w: 'Приёмы пищи — без артикля: <i>have lunch</i>.' },
   { p: 'My son is at ___ school now — lessons finish at three.', o: ['the', 'a', '—'], a: 2, w: 'Сын там учится — школа по назначению, без артикля.' },
   { p: 'I went to ___ school yesterday to talk to my son’s teacher.', o: ['—', 'the', 'a'], a: 1, w: 'Я не учусь, а пришла в здание по делу — <i>the school</i>.' },
   { p: 'I’m tired. I’m going to ___ (кровать).', gap: ['bed'], w: '«Ложиться спать» — <i>go to bed</i>, без артикля.' }
  ]
 }
};
A2_LESSONS_B['a2-questions'] = {
  rule: `<p>Чтобы задать вопрос, сначала посмотрите на глагол в предложении. От него зависит, <b>какое слово встанет первым</b>.</p>
<h5>Общие вопросы: ответ «да» или «нет»</h5>
<ul>
<li><b>Обычный глагол</b> — нужен помощник (auxiliary verb): <i><b>Do</b> you work? <b>Does</b> he eat meat? <b>Did</b> she call? <b>Will</b> they come? <b>Have</b> you seen it?</i> После <i>do / does / did / will</i> глагол в начальной форме, после <i>have / has</i> — в третьей.</li>
<li><b>To be</b> встаёт вперёд сам: <i><b>Are</b> you happy? <b>Was</b> she at home? <b>Is</b> there a bank near here? <b>Is</b> he going to swim? <b>Are</b> you listening?</i></li>
<li><b>Модальный глагол</b> тоже встаёт вперёд сам: <i><b>Can</b> you swim? <b>Should</b> I wait? <b>May</b> I come in?</i></li>
</ul>
<h5>Специальные вопросы: ответ — информация</h5>
<span class="formula">вопросительное слово + общий вопрос</span>
<p><i><b>Where</b> do you live? <b>What</b> did she say? <b>How</b> are you? <b>When</b> can we meet?</i></p>
<h5>Вопрос к подлежащему: who? what?</h5>
<span class="formula">Who / What + глагол + …?</span>
<p>Когда спрашиваем, <b>кто</b> или <b>что</b> совершает действие, помощник не нужен, а глагол остаётся как в утверждении: <i>Who <b>sings</b> this song? What <b>happened</b>?</i> Сравните: <i>Who <b>loves</b> you?</i> — Кто тебя любит? <i>Who <b>do</b> you love?</i> — Кого ты любишь?</p>
<div class="note"><p><b>Есть ещё два типа вопросов.</b> Альтернативный строится как общий, только с выбором через <i>or</i>: <i>Do you like tea <b>or</b> coffee?</i> Вопрос с «хвостиком» (<i>It’s cold, <b>isn’t it</b>?</i>) ждёт вас в лагере B1, в теме «Question tags».</p></div>`,
  ex: [['Do you work in an office?', 'Ты работаешь в офисе?'], ['Were you at home yesterday?', 'Ты был дома вчера?'], ['Can you swim?', 'Ты умеешь плавать?'], ['What do you like doing in your free time?', 'Чем ты любишь заниматься в свободное время?'], ['Who sings this song?', 'Кто поёт эту песню?']],
  q: [
   { p: '___ your sister speak English?', o: ['Does', 'Is', 'Do'], a: 0, w: 'Обычный глагол <i>speak</i>, she — помощник <i>does</i>.' },
   { p: '___ they at school yesterday?', o: ['Did', 'Were', 'Was'], a: 1, w: 'Здесь глагол to be в прошедшем: they — <i>were</i>. Помощник <i>did</i> не нужен.' },
   { p: 'Какой вопрос правильный?', o: ['Do you can drive?', 'Can you drive?', 'You can drive?'], a: 1, w: 'Модальный глагол сам встаёт вперёд, без <i>do</i>.' },
   { p: 'Where ___ you live?', o: ['are', 'do', 'does'], a: 1, w: 'Вопросительное слово + общий вопрос: <i>Where do you live?</i>' },
   { p: 'Who ___ in this house?', o: ['does live', 'lives', 'do live'], a: 1, w: 'Вопрос к подлежащему: без помощника, глагол как в утверждении.' },
   { p: '___ you see the film last night?', gap: ['Did', 'did'], w: '<i>Last night</i> — Past Simple, помощник <i>did</i>.' }
  ]
};
LEVELS.find(l => l.id === 'a2').topics.forEach(t => { if (A2_LESSONS_B[t.id]) Object.assign(t, A2_LESSONS_B[t.id]); });
PASSES.a2.push(
 {k:'e',t:'a2-tooenough',parts:['This bag','isn’t','enough big','for my laptop.'],a:2,fix:'big enough',w:'С прилагательным <i>enough</i> ставим после: <i>big enough</i>.'},
 {k:'c',t:'a2-intens',p:'The view from the top was ___ amazing!',o:['absolutely','very','a bit'],a:0,w:'<i>amazing</i> — сильное прилагательное, с ним <i>absolutely</i>, а не <i>very</i>.'},
 {k:'t',t:'a2-somebody',ru:'Я никого здесь не знаю.',o:['I don’t know anybody here.','I don’t know nobody here.','I know anybody here.'],a:0,w:'В английском одно отрицание: <i>don’t</i> + <i>anybody</i>.'},
 {k:'e',t:'a2-adv',parts:['She','speaks','English','very good.'],a:3,fix:'very well',w:'Как говорит? — наречие <i>well</i>, а не прилагательное <i>good</i>.'},
 {k:'t',t:'a2-should',ru:'Тебе стоит больше отдыхать.',o:['You should rest more.','You should to rest more.','You should resting more.'],a:0,w:'После <i>should</i> — глагол без <i>to</i>.'},
 {k:'c',t:'a2-zeroart',p:'She’s very good at ___ maths.',o:['—','the','a'],a:0,w:'Школьные предметы — без артикля: <i>good at maths</i>.'},
 {k:'c',t:'a2-zeroart',p:'I usually go to work ___ car.',o:['by','by the','with a'],a:0,w:'Транспорт с <i>by</i> — без артикля: <i>by car</i>.'}
);
