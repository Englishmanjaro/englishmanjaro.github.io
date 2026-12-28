// B1 lessons for topics added when the map grew.
const B1_LESSONS_X = {
 'b1-timecl': {
  rule: `<p><b>Придаточные времени</b> начинаются со слов <i>when, as soon as, until, before, after, while</i> и отвечают на вопрос «когда?». Главное правило: если речь о <b>будущем</b>, в придаточном ставим <b>настоящее время</b>, а <i>will</i> — только в главной части.</p>
<span class="formula">when / as soon as / until / before / after + Present Simple, … will + V</span>
<h5>Союзы</h5>
<div class="tbl"><table><tr><th>Союз</th><th>Значение</th><th>Пример</th></tr>
<tr><td><b>when</b></td><td>когда</td><td><i>I’ll call you when I <b>get</b> home.</i></td></tr>
<tr><td><b>as soon as</b></td><td>как только</td><td><i>As soon as the rain <b>stops</b>, we’ll go out.</i></td></tr>
<tr><td><b>until / till</b></td><td>пока не, до тех пор пока</td><td><i>Wait here until I <b>come</b> back.</i></td></tr>
<tr><td><b>before</b></td><td>перед тем как</td><td><i>Turn off the lights before you <b>leave</b>.</i></td></tr>
<tr><td><b>after</b></td><td>после того как</td><td><i>After she <b>finishes</b> school, she’ll go to university.</i></td></tr>
<tr><td><b>while</b></td><td>пока, в то время как</td><td><i>I’ll cook while you <b>are</b> at work.</i></td></tr></table></div>
<h5>Present Perfect после союза</h5>
<p>Если важно, что действие <b>уже закончится</b> к тому моменту, берём Present Perfect: <i>I’ll call you as soon as I’<b>ve finished</b>. Don’t start until everyone <b>has arrived</b>.</i></p>
<h5>Until — «пока не»</h5>
<p>По-русски говорим «пока <b>не</b> вернусь», но после <i>until</i> глагол <b>утвердительный</b>: <i>Wait until I <b>come</b> back</i>, а не <s>until I don’t come back</s>.</p>
<h5>When или if?</h5>
<p><i>When</i> — точно случится: <i>When I see him, I’ll tell him</i> (увижу обязательно). <i>If</i> — может, и не случится: <i>If I see him, I’ll tell him.</i> Правило про настоящее время после обоих одинаковое.</p>
<h5>Порядок и запятая</h5>
<p>Если придаточное стоит в начале, ставим запятую: <i>When I arrive, I’ll call you.</i> В конце запятая не нужна: <i>I’ll call you when I arrive.</i></p>
<div class="note"><p><b>Главная ловушка:</b> по-русски «когда <b>приеду</b>» — будущее время, а по-английски настоящее: <s>when I will arrive</s> → <i>when I <b>arrive</b></i>. Но в обычном вопросе «Когда ты приедешь?» <i>will</i> нужен: <i>When <b>will</b> you arrive?</i> — здесь <i>when</i> не начинает придаточное времени.</p></div>`,
  ex: [['I’ll call you when I get to the hotel.', 'Я позвоню, когда доберусь до отеля.'], ['As soon as the rain stops, we’ll go out.', 'Как только дождь закончится, мы выйдем.'], ['Don’t start until everyone has arrived.', 'Не начинайте, пока все не придут.'], ['I’ll send you the file as soon as I’ve finished it.', 'Пришлю файл, как только закончу.'], ['When will you be back? — When I’ve done the shopping.', 'В вопросе will нужен, в придаточном — нет.']],
  q: [
   { p: 'I’ll send you the photos when I ___ home.', o: ['get', 'will get', 'got'], a: 0, w: 'После <i>when</i> о будущем — Present Simple.' },
   { p: 'We’ll wait here until the bus ___.', o: ['will come', 'comes', 'doesn’t come'], a: 1, w: '<i>Until</i> + утвердительный Present Simple.' },
   { p: 'As soon as she ___ the report, she’ll go on holiday.', o: ['will finish', 'finishes', 'would finish'], a: 1, w: 'После <i>as soon as</i> не ставим <i>will</i>.' },
   { p: 'Before you ___ (leave), please turn off the lights.', gap: ['leave'], w: 'После <i>before</i> — Present Simple: <i>leave</i>.' },
   { p: 'I’ll cook dinner while you ___ a shower.', o: ['have', 'will have', 'had'], a: 0, w: 'После <i>while</i> о будущем — тоже Present Simple.' },
   { p: '— When ___ back? — I don’t know yet.', o: ['will you be', 'are you', 'you will be'], a: 0, w: 'Это обычный вопрос, а не придаточное времени, поэтому <i>will</i> нужен.' }
  ]
 },
 'b1-geoart': {
  rule: `<p>С географическими названиями артикль зависит от того, <b>что это за место</b>. Логика простая: <b>одиночное</b> место (одна гора, один остров, одно озеро, город) — обычно без артикля; <b>группа, цепь, водный поток или «название-описание»</b> (горы, острова, реки, моря, страны со словом States) — с <i>the</i>.</p>
<span class="formula">одно место — без артикля · цепь, группа, вода — the</span>
<h5>Без артикля и с the</h5>
<div class="tbl"><table><tr><th>Без артикля</th><th>С the</th></tr>
<tr><td>континенты, большинство стран, города: <i>Europe, Asia, France, Russia, Paris</i></td><td>страны со словами <i>States, Kingdom, Republic, Emirates</i> и во мн. ч.: <i>the USA, the UK, the Czech Republic, the UAE, the Netherlands, the Philippines</i></td></tr>
<tr><td>отдельные горы: <i>Everest, Mount Elbrus, Kilimanjaro</i></td><td>горные цепи: <i>the Alps, the Urals, the Himalayas, the Caucasus</i></td></tr>
<tr><td>отдельные острова: <i>Sicily, Cyprus, Bali</i></td><td>группы островов: <i>the Canaries, the Maldives, the Kuril Islands</i></td></tr>
<tr><td>озёра: <i>Lake Baikal, Lake Geneva</i></td><td>реки, моря, океаны, каналы: <i>the Volga, the Thames, the Black Sea, the Pacific (Ocean), the Suez Canal</i></td></tr>
<tr><td>улицы, площади, парки: <i>Oxford Street, Red Square, Hyde Park</i></td><td>пустыни, полюса, регионы: <i>the Sahara, the North Pole, the Arctic, the Middle East</i></td></tr></table></div>
<h5>Ещё три подсказки</h5>
<ul>
<li>Названия с <b>of</b> — с <i>the</i>: <i>the Gulf of Mexico, the Isle of Wight, the Republic of Korea</i>.</li>
<li><b>Части света и страны</b>: <i>in <b>the</b> north of Russia, in <b>the</b> south</i>, но с прилагательным без артикля: <i>in northern Russia, in western Europe</i>.</li>
<li>Слово <b>Lake / Mount</b> впереди — артикля нет: <i>Lake Baikal, Mount Everest</i>. Слово <b>River / Sea / Ocean</b> — the остаётся: <i>the River Volga, the Black Sea</i>.</li>
</ul>
<div class="note"><p><b>Частая ошибка:</b> <s>the Russia</s>, <s>the Moscow</s>, <s>the Lake Baikal</s> — тут артикль не нужен. А <s>USA</s> и <s>Alps</s> без the звучат неправильно: <i>the USA, the Alps</i>.</p></div>`,
  ex: [['We spent our holiday in the Alps.', 'Мы провели отпуск в Альпах.'], ['Lake Baikal is the deepest lake in the world.', 'Байкал — самое глубокое озеро в мире.'], ['My cousin lives in the USA, in New York.', 'Мой двоюродный брат живёт в США, в Нью-Йорке.'], ['The Volga flows into the Caspian Sea.', 'Волга впадает в Каспийское море.'], ['They climbed Mount Elbrus last summer.', 'Прошлым летом они поднялись на Эльбрус.']],
  q: [
   { p: '___ Volga is the longest river in Europe.', o: ['The', '—', 'A'], a: 0, w: 'Реки — с <i>the</i>.' },
   { p: 'Have you ever been to ___ Italy?', o: ['—', 'the', 'an'], a: 0, w: 'Большинство стран — без артикля.' },
   { p: 'I’ve never been to ___ USA.', o: ['the', '—', 'a'], a: 0, w: '<i>The</i> USA — из-за слова States.' },
   { p: 'We went skiing in ___ Alps.', o: ['the', '—', 'a'], a: 0, w: 'Горные цепи — с <i>the</i>.' },
   { p: '___ Lake Baikal is in Siberia.', o: ['—', 'The', 'A'], a: 0, w: 'Слово <i>Lake</i> впереди — без артикля.' },
   { p: 'They spent a week on ___ Maldives.', gap: ['the'], w: 'Группа островов — с <i>the</i>.' }
  ]
 },
 'b1-quant': {
  rule: `<p><b>Слова количества</b> показывают, сколько чего-то есть. В этой теме — <i>a few / a little, few / little</i> и слова для пары: <i>both, either, neither</i>.</p>
<h5>A few / a little и few / little</h5>
<div class="tbl"><table><tr><th></th><th>Исчисляемые (мн. ч.)</th><th>Неисчисляемые</th></tr>
<tr><td>немного, несколько — и этого хватает</td><td><i><b>a few</b> friends, a few minutes</i></td><td><i><b>a little</b> money, a little time</i></td></tr>
<tr><td>мало, почти нет — не хватает</td><td><i><b>few</b> friends, few people</i></td><td><i><b>little</b> money, little time</i></td></tr></table></div>
<p>Артикль <i>a</i> меняет настроение: <i>I have <b>a few</b> friends here</i> — у меня тут есть друзья, всё хорошо. <i>I have <b>few</b> friends here</i> — друзей почти нет, мне одиноко. В разговоре вместо <i>few / little</i> часто говорят <i>not many / not much</i> или <i>very few / very little</i>.</p>
<p><i>A little</i> перед прилагательным значит «немного, слегка»: <i>I’m <b>a little</b> tired.</i></p>
<h5>Both, either, neither — когда речь о двух</h5>
<div class="tbl"><table><tr><th>Слово</th><th>Значение</th><th>Пример</th></tr>
<tr><td><b>both</b></td><td>оба</td><td><i><b>Both</b> rooms <b>are</b> free. <b>Both of</b> my sisters live in Rome.</i></td></tr>
<tr><td><b>either</b></td><td>любой из двух; с <i>not</i> — ни тот, ни другой</td><td><i>You can sit on <b>either</b> side. I don’t like <b>either of</b> them.</i></td></tr>
<tr><td><b>neither</b></td><td>ни один из двух</td><td><i><b>Neither</b> answer <b>is</b> correct. <b>Neither of</b> them called.</i></td></tr></table></div>
<span class="formula">both + мн. ч. · either / neither + ед. ч. · both / either / neither of + the / my / them…</span>
<p>Перед существительным после <i>of</i> обязательно <i>the, my, these…</i>: <i>both of <b>the</b> books</i>, а не <s>both of books</s>. С местоимением <i>of</i> обязателен: <i>both of <b>us</b>, neither of <b>them</b></i>.</p>
<p>Пары: <i><b>both</b> Tom <b>and</b> Anna</i> — и Том, и Анна; <i><b>either</b> tea <b>or</b> coffee</i> — или чай, или кофе; <i><b>neither</b> Tom <b>nor</b> Anna</i> — ни Том, ни Анна.</p>
<div class="note"><p><b>Одно отрицание.</b> По-русски «ни один не пришёл» — два отрицания, а в английском <i>neither</i> уже отрицательное, поэтому глагол утвердительный: <s>Neither of them didn’t come.</s> → <i>Neither of them <b>came</b>.</i> Если в предложении уже есть <i>not</i>, берём <i>either</i>: <i>I <b>don’t</b> know <b>either</b> of them.</i></p></div>`,
  ex: [['Could I have a little milk in my coffee?', 'Можно мне немного молока в кофе?'], ['Few people know about this place.', 'Мало кто знает об этом месте.'], ['Neither of my parents speaks English.', 'Ни один из моих родителей не говорит по-английски.'], ['Both of my sisters live in Rome.', 'Обе мои сестры живут в Риме.'], ['You can have either tea or coffee.', 'Можешь выбрать чай или кофе.']],
  q: [
   { p: 'There’s ___ cheese left — enough for a sandwich.', o: ['a few', 'a little', 'few'], a: 1, w: '<i>Cheese</i> неисчисляемое, и его хватает — <i>a little</i>.' },
   { p: 'The film was so boring that ___ people stayed until the end.', o: ['a few', 'few', 'little'], a: 1, w: 'Почти никто, негатив, исчисляемое — <i>few</i>.' },
   { p: 'You can take ___ seat — they’re both free.', o: ['both', 'neither', 'either'], a: 2, w: 'Любое из двух — <i>either</i> + ед. ч.' },
   { p: 'I asked two shops, but ___ of them had my size.', gap: ['neither'], w: 'Ни один из двух — <i>neither</i>, глагол без <i>not</i>.' },
   { p: 'I’m ___ tired. I think I’ll go to bed.', o: ['a little', 'a few', 'few'], a: 0, w: '<i>A little</i> перед прилагательным — «немного».' },
   { p: '___ my brother ___ my sister can swim. They’re both afraid of water.', o: ['Neither … nor', 'Either … or', 'Both … and'], a: 0, w: 'Ни тот, ни другой — <i>neither … nor</i>.' }
  ]
 },
 'b1-modposs': {
  rule: `<p>Когда мы <b>не уверены</b> и говорим «может быть, возможно», используем модальные глаголы <b>may, might, could</b>.</p>
<span class="formula">may / might / could + V (без to) · may not / might not + V</span>
<h5>Когда используем</h5>
<ul>
<li>предположение о настоящем: <i>Where’s Anna? — She <b>might be</b> in the kitchen.</i></li>
<li>возможность в будущем: <i>Take an umbrella — it <b>may rain</b> later.</i></li>
<li>неуверенные планы: <i>I <b>might go</b> to the gym tonight, I haven’t decided.</i></li>
</ul>
<h5>May, might или could?</h5>
<p>В утверждении все три значат почти одно и то же. <i>May</i> — чуть увереннее и официальнее, <i>might</i> — самое частое в разговоре, <i>could</i> — «вполне возможно, такое может быть».</p>
<h5>Формы</h5>
<p>Модальные глаголы одинаковы для всех лиц, после них глагол без <i>to</i> и без -s: <i>She might <b>be</b> late</i>, а не <s>She mights be</s> или <s>might to be</s>. Отрицание — просто <i>not</i> после модального: <i>He <b>might not</b> come</i> (<s>doesn’t might</s>). Сокращение <i>mightn’t</i> встречается, а <i>mayn’t</i> — нет.</p>
<h5>Шкала уверенности</h5>
<div class="tbl"><table><tr><th>Уверенность</th><th>Пример</th></tr>
<tr><td>точно да</td><td><i>He <b>will</b> be there. He <b>must</b> be tired</i> (наверняка).</td></tr>
<tr><td>возможно</td><td><i>He <b>may / might / could</b> be there.</i></td></tr>
<tr><td>возможно, нет</td><td><i>He <b>may not / might not</b> be there.</i></td></tr>
<tr><td>точно нет</td><td><i>He <b>can’t</b> be there. He <b>won’t</b> be there.</i></td></tr></table></div>
<h5>Maybe и may be</h5>
<p>Вместо модального можно сказать <i>maybe / perhaps</i> + обычное время: <i><b>Maybe</b> he <b>is</b> at home</i> = <i>He <b>might be</b> at home.</i> <i>Maybe</i> (наречие) пишется слитно, а <i>may be</i> раздельно — это глагол.</p>
<div class="note"><p><b>Ловушка с could:</b> <i>could</i> в утверждении — «возможно», а <i>couldn’t</i> — не «возможно, нет», а «<b>не может быть</b>»: <i>It couldn’t be true!</i> Чтобы сказать «возможно, нет», используйте <i>may not / might not</i>.</p></div>`,
  ex: [['Take an umbrella — it might rain later.', 'Возьми зонт — позже может пойти дождь.'], ['He may not come to the meeting.', 'Возможно, он не придёт на встречу.'], ['The keys could be in the car.', 'Ключи, может быть, в машине.'], ['Maybe she’s at work. = She might be at work.', 'Может, она на работе.'], ['That can’t be Tom — he’s in London.', 'Это не может быть Том — он в Лондоне.']],
  q: [
   { p: 'I’m not sure, but I ___ go to the gym tonight.', o: ['might', 'must', 'will'], a: 0, w: 'Нет уверенности — <i>might</i>.' },
   { p: 'She ___ late — the traffic is terrible today.', o: ['may be', 'may to be', 'mays be'], a: 0, w: 'После <i>may</i> — глагол без <i>to</i> и без -s.' },
   { p: 'He’s ill, so he ___ come to work tomorrow.', o: ['might not', 'doesn’t might', 'might not to'], a: 0, w: 'Отрицание: <i>might not</i> + V.' },
   { p: 'Where’s Anna? — I don’t know. She ___ be in the kitchen, but I’m not sure.', gap: ['might', 'may', 'could'], w: 'Предположение без уверенности — <i>might</i>, <i>may</i> или <i>could</i>.' },
   { p: 'That ___ be John at the door — he’s on holiday in Spain.', o: ['can’t', 'might', 'may'], a: 0, w: 'Мы уверены, что нет, — <i>can’t</i>.' },
   { p: '___ it will snow tomorrow.', o: ['Maybe', 'May be', 'Might'], a: 0, w: 'Наречие «может быть» пишется слитно — <i>maybe</i>.' }
  ]
 },
 'b1-edings': {
  rule: `<p>Многие прилагательные о чувствах бывают в двух формах — на <b>-ed</b> и на <b>-ing</b>. Обе образованы от глагола (<i>bore</i> — наскучить, <i>interest</i> — интересовать), но значат разное.</p>
<span class="formula">-ed — что чувствует человек · -ing — что вызывает это чувство</span>
<h5>Разница</h5>
<ul>
<li><b>-ed</b> — состояние человека, «мне…»: <i>I’m <b>bored</b>.</i> — Мне скучно. <i>She was <b>surprised</b>.</i> — Она удивилась.</li>
<li><b>-ing</b> — какой предмет, ситуация или человек: <i>The film is <b>boring</b>.</i> — Фильм скучный. <i>The news was <b>surprising</b>.</i> — Новость удивительная.</li>
</ul>
<p>Часто обе формы в одной фразе: <i>The lesson was <b>boring</b>, so the students were <b>bored</b>.</i></p>
<h5>Частые пары</h5>
<div class="tbl"><table><tr><th>-ed (чувствую)</th><th>-ing (вызывает)</th><th>Перевод</th></tr>
<tr><td><i>bored</i></td><td><i>boring</i></td><td>скучающий / скучный</td></tr>
<tr><td><i>interested</i></td><td><i>interesting</i></td><td>заинтересованный / интересный</td></tr>
<tr><td><i>tired</i></td><td><i>tiring</i></td><td>уставший / утомительный</td></tr>
<tr><td><i>excited</i></td><td><i>exciting</i></td><td>в радостном ожидании / захватывающий</td></tr>
<tr><td><i>surprised</i></td><td><i>surprising</i></td><td>удивлённый / удивительный</td></tr>
<tr><td><i>confused</i></td><td><i>confusing</i></td><td>сбитый с толку / запутанный</td></tr>
<tr><td><i>embarrassed</i></td><td><i>embarrassing</i></td><td>смущённый / неловкий</td></tr>
<tr><td><i>disappointed</i></td><td><i>disappointing</i></td><td>разочарованный / разочаровывающий</td></tr>
<tr><td><i>frightened</i></td><td><i>frightening</i></td><td>испуганный / страшный</td></tr>
<tr><td><i>relaxed</i></td><td><i>relaxing</i></td><td>расслабленный / расслабляющий</td></tr></table></div>
<h5>Предлоги после -ed</h5>
<p><i>interested <b>in</b>, bored <b>with</b>, tired <b>of</b></i> (надоело), <i>excited <b>about</b>, surprised <b>at / by</b>, disappointed <b>with</b></i>: <i>I’m interested <b>in</b> history. I’m tired <b>of</b> waiting.</i></p>
<div class="note"><p><b>Осторожно, когда говорите о себе:</b> <i>I’m <b>boring</b></i> значит «я зануда», а не «мне скучно», а <i>I’m <b>interesting</b></i> — «я интересный человек». О своих чувствах говорим с <b>-ed</b>: <i>I’m bored. I’m interested.</i></p></div>`,
  ex: [['I was so tired after that long flight.', 'Я так устала после долгого перелёта.'], ['The long flight was really tiring.', 'Долгий перелёт был очень утомительным.'], ['Are you interested in modern art?', 'Тебе интересно современное искусство?'], ['The lesson was boring, so the students were bored.', 'Урок был скучным, и ученики скучали.'], ['I’m tired of waiting.', 'Мне надоело ждать.']],
  q: [
   { p: 'The lecture was so ___ that I fell asleep.', o: ['bored', 'boring', 'bore'], a: 1, w: 'Лекция вызывает скуку — <i>boring</i>.' },
   { p: 'We were ___ to hear that the shop had closed.', o: ['surprising', 'surprised', 'surprise'], a: 1, w: 'Наше чувство — <i>surprised</i>.' },
   { p: 'These instructions are really ___. I don’t understand anything.', o: ['confusing', 'confused', 'confuse'], a: 0, w: 'Инструкции сбивают с толку — <i>confusing</i>.' },
   { p: 'I’m very ___ (excite) about our trip to Italy!', gap: ['excited'], w: 'Чувство человека — <i>excited</i>.' },
   { p: 'I’m really ___ in history.', o: ['interested', 'interesting', 'interest'], a: 0, w: 'Своё чувство — <i>interested in</i>.' },
   { p: 'He felt ___ when he forgot her name.', o: ['embarrassed', 'embarrassing', 'embarrass'], a: 0, w: 'Что он почувствовал — <i>embarrassed</i>.' }
  ]
 },
 'b1-sosuch': {
  rule: `<p>Эти слова <b>усиливают</b> прилагательные или показывают меру: <i>so / such</i> — «такой, так», <i>too</i> — «слишком», <i>enough</i> — «достаточно».</p>
<h5>So или such?</h5>
<div class="tbl"><table><tr><th>Слово</th><th>Что после него</th><th>Пример</th></tr>
<tr><td><b>so</b></td><td>прилагательное или наречие без существительного</td><td><i>It was <b>so</b> cold. She speaks <b>so</b> fast.</i></td></tr>
<tr><td><b>such a / an</b></td><td>(прил.) + сущ. в ед. ч.</td><td><i>It was <b>such a</b> cold day. It’s <b>such an</b> interesting book.</i></td></tr>
<tr><td><b>such</b></td><td>(прил.) + мн. ч. или неисчисляемое</td><td><i>They’re <b>such</b> nice people. We had <b>such</b> good weather.</i></td></tr></table></div>
<p>С количеством — <i><b>so</b> much / many</i>: <i>There were <b>so many</b> people!</i></p>
<h5>So / such … that — результат</h5>
<p><i>It was <b>so</b> cold <b>that</b> we stayed at home. It was <b>such a</b> good film <b>that</b> I watched it twice.</i> — «Так…, что…». В разговоре <i>that</i> можно опустить.</p>
<h5>Too — слишком</h5>
<span class="formula">too + прил. / наречие · too much + неисч. · too many + мн. ч.</span>
<p><i>Too</i> — больше, чем нужно, обычно это проблема: <i>This bag is <b>too</b> heavy. You drive <b>too</b> fast. I’ve eaten <b>too much</b> cake.</i></p>
<h5>Enough — достаточно</h5>
<span class="formula">прил. / наречие + enough · enough + сущ.</span>
<p><i>Enough</i> стоит <b>после</b> прилагательного, но <b>перед</b> существительным: <i>He isn’t old <b>enough</b>. We don’t have <b>enough</b> time.</i></p>
<h5>Продолжение: to V и for</h5>
<p>После <i>too</i> и <i>enough</i> часто идёт <i>to</i> + V (что сделать) или <i>for</i> + кто-то: <i>The coffee is <b>too hot to drink</b>. Is it warm <b>enough for you</b>? She’s old <b>enough to drive</b>.</i></p>
<div class="note"><p><b>Too — это не very.</b> <i>Very</i> — «очень», без оценки: <i>The dress is <b>very</b> expensive, but I’ll buy it.</i> <i>Too</i> — «слишком», что-то мешает: <i>The dress is <b>too</b> expensive. I can’t buy it.</i> Поэтому «я очень рад» — <i>I’m very happy</i>, а не <s>I’m too happy</s>.</p></div>`,
  ex: [['We had such a good time at the party.', 'Мы так хорошо провели время на вечеринке.'], ['The music was too loud to talk.', 'Музыка была слишком громкой, чтобы разговаривать.'], ['I’m not tall enough to reach the top shelf.', 'Я недостаточно высокого роста, чтобы дотянуться до верхней полки.'], ['There were so many people that we couldn’t get in.', 'Было так много народу, что мы не смогли войти.'], ['The dress is very expensive, but I’ll buy it.', 'Платье очень дорогое, но я его куплю (very — не мешает).']],
  q: [
   { p: 'It was ___ a beautiful view that we stayed for an hour.', o: ['so', 'such', 'too'], a: 1, w: 'Перед <i>a</i> + сущ. — <i>such</i>.' },
   { p: 'The soup is ___ salty. I can’t eat it.', o: ['too', 'enough', 'such'], a: 0, w: 'Больше, чем нужно, — <i>too</i>.' },
   { p: 'She isn’t ___ to drive a car.', o: ['enough old', 'old enough', 'too old enough'], a: 1, w: '<i>Enough</i> стоит после прилагательного.' },
   { p: 'I was ___ tired that I went to bed at nine.', gap: ['so'], w: 'Перед прилагательным без сущ. — <i>so</i>.' },
   { p: 'They’re ___ friendly people!', o: ['such', 'such a', 'so'], a: 0, w: 'Прил. + сущ. во мн. ч. — <i>such</i> без артикля.' },
   { p: 'We don’t have ___ to finish the project.', o: ['enough time', 'time enough', 'too time'], a: 0, w: '<i>Enough</i> стоит перед существительным.' }
  ]
 },
 'b1-qtags': {
  rule: `<p><b>Хвостовой вопрос</b> (question tag) — короткий вопрос в конце фразы, как русское «не так ли?», «да?», «правда?». Им просим подтвердить то, что мы и так думаем, или просто поддерживаем разговор.</p>
<span class="formula">утверждение + отрицательный хвост · отрицание + положительный хвост</span>
<h5>Как построить хвост</h5>
<ul>
<li>берём <b>вспомогательный или модальный глагол</b> из предложения (<i>be, have, can, will, should…</i>);</li>
<li>подлежащее заменяем <b>местоимением</b>: <i>your sister</i> → <i>she</i>, <i>the film</i> → <i>it</i>;</li>
<li>если вспомогательного глагола нет (Present / Past Simple), берём <b>do / does / did</b>.</li>
</ul>
<h5>Шаблоны</h5>
<div class="tbl"><table><tr><th>Глагол</th><th>Утверждение → хвост</th><th>Отрицание → хвост</th></tr>
<tr><td>to be</td><td><i>She’s French, <b>isn’t she</b>?</i></td><td><i>You aren’t busy, <b>are you</b>?</i></td></tr>
<tr><td>Present Simple</td><td><i>You live here, <b>don’t you</b>?</i></td><td><i>He doesn’t smoke, <b>does he</b>?</i></td></tr>
<tr><td>Past Simple</td><td><i>They left, <b>didn’t they</b>?</i></td><td><i>You didn’t call, <b>did you</b>?</i></td></tr>
<tr><td>Present Perfect</td><td><i>You’ve met him, <b>haven’t you</b>?</i></td><td><i>She hasn’t eaten, <b>has she</b>?</i></td></tr>
<tr><td>will</td><td><i>You’ll help, <b>won’t you</b>?</i></td><td><i>It won’t rain, <b>will it</b>?</i></td></tr>
<tr><td>can</td><td><i>You can swim, <b>can’t you</b>?</i></td><td><i>He can’t drive, <b>can he</b>?</i></td></tr></table></div>
<h5>Особые случаи</h5>
<ul>
<li><i>I am</i> → <b>aren’t I</b>: <i>I’m right, <b>aren’t I</b>?</i> (<s>amn’t I</s>)</li>
<li><i>Let’s</i> → <b>shall we</b>: <i>Let’s go, <b>shall we</b>?</i></li>
<li>просьба → <b>will you / can you</b>: <i>Close the door, <b>will you</b>?</i></li>
<li><i>There is / are</i> → <b>isn’t there / aren’t there</b>: <i>There’s a bank near here, <b>isn’t there</b>?</i></li>
<li><i>never, nobody, nothing</i> уже отрицательные → хвост положительный: <i>You <b>never</b> smoke, <b>do you</b>?</i></li>
</ul>
<h5>Интонация</h5>
<p>Голос <b>вниз</b> — мы уверены и ждём согласия: <i>Nice day, isn’t it?</i> Голос <b>вверх</b> — правда не знаем, это настоящий вопрос.</p>
<div class="note"><p><b>Как отвечать:</b> по факту, а не «соглашаясь» с вопросом. <i>You don’t eat meat, do you?</i> — <i><b>No, I don’t</b></i> (не ем) или <i><b>Yes, I do</b></i> (ем). По-русски «Да, не ем», а по-английски <s>Yes, I don’t</s> невозможно.</p></div>`,
  ex: [['It’s cold today, isn’t it?', 'Сегодня холодно, правда?'], ['You don’t eat meat, do you?', 'Ты ведь не ешь мясо?'], ['They went to Spain last year, didn’t they?', 'Они ведь ездили в Испанию в прошлом году?'], ['I’m late, aren’t I?', 'Я опоздала, да?'], ['Let’s take a taxi, shall we?', 'Давай возьмём такси?']],
  q: [
   { p: 'You work in a bank, ___?', o: ['don’t you', 'aren’t you', 'do you'], a: 0, w: 'Present Simple, утверждение — <i>don’t you</i>.' },
   { p: 'She hasn’t called yet, ___?', o: ['hasn’t she', 'has she', 'did she'], a: 1, w: 'Отрицание — положительный хвост с тем же <i>has</i>.' },
   { p: 'I’m late again, ___?', o: ['amn’t I', 'am I', 'aren’t I'], a: 2, w: 'После <i>I am</i> — особый хвост <i>aren’t I</i>.' },
   { p: 'They’ll be here soon, ___ they?', gap: ['won’t', "won't"], w: '<i>Will</i> в утверждении — хвост <i>won’t</i>.' },
   { p: 'Let’s have a break, ___?', o: ['shall we', 'will we', 'don’t we'], a: 0, w: 'После <i>Let’s</i> — хвост <i>shall we</i>.' },
   { p: 'There’s a pharmacy near here, ___?', o: ['isn’t there', 'isn’t it', 'is there'], a: 0, w: 'В хвосте повторяем <i>there</i>: <i>isn’t there</i>.' }
  ]
 }
};
LEVELS.find(l => l.id === 'b1').topics.forEach(t => { if (B1_LESSONS_X[t.id]) Object.assign(t, B1_LESSONS_X[t.id]); });

// used to / would: the rule already mentions would, so only an example is added.
const u = LEVELS.find(l => l.id === 'b1').topics.find(t => t.id === 'b1-usedto');
u.ex.push(['When I was a student, I would read until three in the morning.', 'Когда я был студентом, я, бывало, читал до трёх ночи.']);

PASSES.b1.push(
  {k:'c',t:'b1-geoart',p:'We spent our holiday in ___ Alps.',o:['the','—','an'],a:0,w:'Горные цепи — с <i>the</i>.'},
  {k:'e',t:'b1-timecl',parts:['I’ll text you','as soon as','I will land','in Rome.'],a:2,fix:'I land',w:'После <i>as soon as</i> — Present Simple, без <i>will</i>.'},
  {k:'c',t:'b1-quant',p:'Hurry up! We have very ___ time.',o:['little','few','a few'],a:0,w:'Мало, неисчисляемое — <i>little</i>.'},
  {k:'t',t:'b1-modposs',ru:'Возможно, она не знает об этом.',o:['She might not know about it.','She mightn’t to know about it.','She doesn’t might know about it.'],a:0,w:'<i>Might not</i> + глагол без <i>to</i>.'},
  {k:'e',t:'b1-edings',parts:['I was','really','boring','at the meeting.'],a:2,fix:'bored',w:'Своё чувство — <i>bored</i>.'},
  {k:'c',t:'b1-sosuch',p:'It was ___ expensive restaurant that we only had coffee.',o:['such an','so','so an'],a:0,w:'<i>Such</i> + артикль + прил. + сущ.'},
  {k:'c',t:'b1-qtags',p:'You’ve been to Rome before, ___?',o:['haven’t you','didn’t you','have you'],a:0,w:'<i>You’ve</i> = <i>you have</i> — хвост <i>haven’t you</i>.'}
);
