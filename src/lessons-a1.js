// Full lessons for camp A1 «Подножие»: rule (Russian), examples, short check.
// q: {p, o, a, w} — choose; {p, gap, w} — type the answer.
const A1_LESSONS = {
 'a1-be': {
  rule: `<p>Глагол <b>to be</b> — «быть, являться, находиться». В русском в настоящем времени его обычно пропускают («Я учитель», «Она дома»), а в английском в предложении обязательно должен быть глагол: <i>I <b>am</b> a teacher. She <b>is</b> at home.</i> В настоящем времени у него три формы: <i>am, is, are</i>.</p>
<h5>Когда используем</h5>
<ul>
<li>кто человек, имя, профессия: <i>I’m Anna. He’s a doctor.</i></li>
<li>откуда: <i>We’re from Russia.</i> — Мы из России.</li>
<li>где находится: <i>The keys are on the table.</i> — Ключи на столе.</li>
<li>какой, состояние, чувства: <i>The room is small. I’m tired. Are you cold?</i> — Тебе холодно?</li>
<li>возраст: <i>She’s 30.</i> — Ей 30 (не <s>She has 30</s>).</li>
<li>погода и время: <i>It’s sunny. It’s 5 o’clock.</i></li>
</ul>
<h5>Утверждение и отрицание</h5>
<span class="formula">кто + am / is / are · отрицание: am / is / are + not</span>
<div class="tbl"><table><tr><th>Кто</th><th>Полная форма</th><th>Сокращение</th><th>Отрицание</th></tr>
<tr><td>I</td><td><i>I am</i></td><td><i>I’m</i></td><td><i>I’m not</i></td></tr>
<tr><td>you</td><td><i>you are</i></td><td><i>you’re</i></td><td><i>you aren’t / you’re not</i></td></tr>
<tr><td>he</td><td><i>he is</i></td><td><i>he’s</i></td><td><i>he isn’t / he’s not</i></td></tr>
<tr><td>she</td><td><i>she is</i></td><td><i>she’s</i></td><td><i>she isn’t / she’s not</i></td></tr>
<tr><td>it</td><td><i>it is</i></td><td><i>it’s</i></td><td><i>it isn’t / it’s not</i></td></tr>
<tr><td>we</td><td><i>we are</i></td><td><i>we’re</i></td><td><i>we aren’t / we’re not</i></td></tr>
<tr><td>they</td><td><i>they are</i></td><td><i>they’re</i></td><td><i>they aren’t / they’re not</i></td></tr></table></div>
<p>Сокращения <s>amn’t</s> нет — только <i>I’m not</i>. Вместо he / she / it может стоять любое существительное в единственном числе (<i>my sister <b>is</b></i>), вместо they — во множественном (<i>my parents <b>are</b></i>).</p>
<h5>Вопрос</h5>
<span class="formula">Am / Is / Are + кто + …?</span>
<p>Просто меняем местами глагол и подлежащее, помощник <i>do</i> не нужен: <i>You are tired → <b>Are you</b> tired?</i> С вопросительным словом: <i>Where <b>are</b> you from? How old <b>is</b> he?</i></p>
<h5>Краткие ответы</h5>
<div class="tbl"><table><tr><th>Вопрос</th><th>Да</th><th>Нет</th></tr>
<tr><td><i>Am I…?</i></td><td><i>Yes, you are.</i></td><td><i>No, you aren’t.</i></td></tr>
<tr><td><i>Are you…?</i></td><td><i>Yes, I am.</i></td><td><i>No, I’m not.</i></td></tr>
<tr><td><i>Is he…?</i></td><td><i>Yes, he is.</i></td><td><i>No, he isn’t.</i></td></tr>
<tr><td><i>Is she…?</i></td><td><i>Yes, she is.</i></td><td><i>No, she isn’t.</i></td></tr>
<tr><td><i>Is it…?</i></td><td><i>Yes, it is.</i></td><td><i>No, it isn’t.</i></td></tr>
<tr><td><i>Are we…?</i></td><td><i>Yes, we are.</i></td><td><i>No, we aren’t.</i></td></tr>
<tr><td><i>Are they…?</i></td><td><i>Yes, they are.</i></td><td><i>No, they aren’t.</i></td></tr></table></div>
<p>В кратком «да» сокращать нельзя: <i>Yes, I am</i> (не <s>Yes, I’m</s>), <i>Yes, she is</i> (не <s>Yes, she’s</s>).</p>
<div class="note"><p><b>Главная ошибка — пропустить глагол, как в русском:</b> <s>I teacher</s>, <s>She at home</s>. И не смешивайте to be с Present Simple: <s>I am work</s> → <i>I work</i>; <s>Do you are…?</s> → <i>Are you…?</i></p></div>`,
  ex: [['I’m from Russia.', 'Я из России.'], ['She isn’t at work today.', 'Её сегодня нет на работе.'], ['My parents are teachers.', 'Мои родители — учителя.'], ['How old are you? — I’m 25.', 'Сколько тебе лет? — 25.'], ['Are they your friends? — Yes, they are.', 'Это твои друзья? — Да.']],
  q: [
   { p: 'My sister ___ a doctor.', o: ['am', 'is', 'are'], a: 1, w: '<i>My sister</i> = she, поэтому <i>is</i>.' },
   { p: '___ you hungry?', o: ['Is', 'Are', 'Am'], a: 1, w: 'С <i>you</i> всегда <i>are</i>, и в вопросе глагол стоит первым.' },
   { p: 'We ___ not at home now.', o: ['is', 'am', 'are'], a: 2, w: '<i>We</i> — <i>are</i>.' },
   { p: 'Are you a student? — Yes, I ___.', o: ['am', '’m', 'are'], a: 0, w: 'В кратком «да» не сокращаем: <i>Yes, I am.</i>' },
   { p: 'Is your flat big? — No, it ___.', o: ['isn’t', 'aren’t', 'doesn’t'], a: 0, w: 'Вопрос с <i>is</i> — в ответе <i>isn’t</i>.' },
   { p: 'I ___ (be) 25 years old.', gap: ['am', '’m', "'m"], w: 'С <i>I</i> только <i>am</i>. Возраст в английском — через to be: <i>I am 25</i>.' }
  ]
 },
 'a1-ps': {
  rule: `<p><b>Present Simple</b> (простое настоящее) — то, что происходит <b>регулярно, всегда или по расписанию</b>: привычки, факты о себе, распорядок дня, общеизвестные истины.</p>
<h5>Когда используем</h5>
<ul>
<li>привычки и то, что повторяется: <i>I <b>drink</b> coffee every morning.</i> — Я пью кофе каждое утро.</li>
<li>факты о себе и постоянные ситуации: <i>She <b>lives</b> in Kazan. He <b>works</b> in a bank.</i></li>
<li>общеизвестные истины: <i>Water <b>boils</b> at 100 degrees.</i></li>
<li>расписания: <i>The train <b>leaves</b> at 6.</i></li>
</ul>
<h5>Утверждение</h5>
<span class="formula">I / you / we / they + глагол · he / she / it + глагол + -s</span>
<div class="tbl"><table><tr><th>Кто</th><th>Утверждение</th></tr>
<tr><td>I</td><td><i>I work</i></td></tr>
<tr><td>you</td><td><i>you work</i></td></tr>
<tr><td>he</td><td><i>he work<b>s</b></i></td></tr>
<tr><td>she</td><td><i>she work<b>s</b></i></td></tr>
<tr><td>it</td><td><i>it work<b>s</b></i></td></tr>
<tr><td>we</td><td><i>we work</i></td></tr>
<tr><td>they</td><td><i>they work</i></td></tr></table></div>
<p><b>Как добавить -s</b> к глаголу после he / she / it:</p>
<ul>
<li>обычно просто <b>-s</b>: <i>play → plays, read → reads</i></li>
<li><b>-es</b> после <i>s, ss, sh, ch, x, o</i>: <i>watch → watches, go → goes, do → does</i></li>
<li>согласная + <i>y</i> → <b>-ies</b>: <i>study → studies</i>; но гласная + <i>y</i> → просто -s: <i>play → plays</i></li>
<li>исключение: <i>have → <b>has</b></i></li>
</ul>
<p>Вместо he / she / it может стоять любое слово в единственном числе: <i>my mum <b>cooks</b>, the shop <b>opens</b>, Anna <b>likes</b></i>.</p>
<h5>Отрицание</h5>
<span class="formula">don’t / doesn’t + глагол (без -s)</span>
<div class="tbl"><table><tr><th>Полная форма</th><th>Сокращение</th></tr>
<tr><td><i>I / you / we / they <b>do not</b> work</i></td><td><i>I <b>don’t</b> work</i></td></tr>
<tr><td><i>he / she / it <b>does not</b> work</i></td><td><i>she <b>doesn’t</b> work</i></td></tr></table></div>
<p>Окончание -s «переходит» в <i>does</i>, поэтому после <i>doesn’t</i> глагол без -s: <i>She doesn’t work</i> (не <s>doesn’t works</s>).</p>
<h5>Вопрос</h5>
<span class="formula">Do / Does + кто + глагол?</span>
<p><i><b>Do</b> I / you / we / they work? · <b>Does</b> he / she / it work?</i></p>
<p>С вопросительным словом оно стоит в самом начале: <i><b>Where</b> do you live? <b>What time</b> does the film start?</i></p>
<h5>Краткие ответы</h5>
<p>На вопрос «да/нет» англичане редко отвечают одним словом. Обычно повторяют местоимение и помощник <i>do / does</i>, а смысловой глагол не повторяют: «Ты работаешь? — Да, (работаю)».</p>
<div class="tbl"><table><tr><th>Вопрос</th><th>Да</th><th>Нет</th></tr>
<tr><td><i>Do I…?</i></td><td><i>Yes, you do.</i></td><td><i>No, you don’t.</i></td></tr>
<tr><td><i>Do you…?</i></td><td><i>Yes, I do.</i></td><td><i>No, I don’t.</i></td></tr>
<tr><td><i>Does he…?</i></td><td><i>Yes, he does.</i></td><td><i>No, he doesn’t.</i></td></tr>
<tr><td><i>Does she…?</i></td><td><i>Yes, she does.</i></td><td><i>No, she doesn’t.</i></td></tr>
<tr><td><i>Does it…?</i></td><td><i>Yes, it does.</i></td><td><i>No, it doesn’t.</i></td></tr>
<tr><td><i>Do we…?</i></td><td><i>Yes, we do.</i></td><td><i>No, we don’t.</i></td></tr>
<tr><td><i>Do they…?</i></td><td><i>Yes, they do.</i></td><td><i>No, they don’t.</i></td></tr></table></div>
<p>Обратите внимание: на вопрос с <i>you</i> отвечаем от себя (<i>I</i>), а на вопрос с <i>I</i> — <i>you</i>. Ответ <i><s>Yes, I like.</s></i> — ошибка: нужно <i>Yes, I do.</i></p>
<h5>Слова-подсказки</h5>
<p><i>always, usually, often, sometimes, never</i> (стоят перед глаголом: <i>I <b>often</b> read</i>), <i>every day / week, on Mondays, at weekends, once a week</i> (обычно в конце).</p>
<div class="note"><p><b>Не путайте с to be.</b> Если в предложении есть <i>am / is / are</i>, помощник <i>do</i> не нужен: <i>Are you tired?</i> (не <s>Do you are tired?</s>), <i>She isn’t at home.</i></p></div>`,
  ex: [['I get up at 7 every day.', 'Я встаю в 7 каждый день.'], ['He works in a bank.', 'Он работает в банке.'], ['We don’t work on Sundays.', 'Мы не работаем по воскресеньям.'], ['Does your sister drink coffee? — No, she doesn’t.', 'Твоя сестра пьёт кофе? — Нет.'], ['Where do they live?', 'Где они живут?']],
  q: [
   { p: 'She ___ English every Tuesday.', o: ['study', 'studies', 'is study'], a: 1, w: 'После <i>she</i> добавляем -s; <i>y</i> после согласной меняется на <i>ies</i>.' },
   { p: '___ your brother live in Moscow?', o: ['Do', 'Does', 'Is'], a: 1, w: '<i>Your brother</i> = he, поэтому вопрос с <i>does</i>.' },
   { p: 'He doesn’t ___ meat.', o: ['eats', 'eat', 'eating'], a: 1, w: 'После <i>doesn’t</i> глагол без -s.' },
   { p: 'Do they have a car? — Yes, they ___.', o: ['have', 'do', 'are'], a: 1, w: 'Краткий ответ повторяет помощника: <i>Yes, they do.</i>' },
   { p: 'Does it rain a lot here? — No, it ___.', o: ['don’t', 'doesn’t', 'isn’t'], a: 1, w: 'Вопрос с <i>does</i> — и в ответе <i>doesn’t</i>.' },
   { p: 'He ___ (go) to work by bus.', gap: ['goes'], w: '<i>go</i> после <i>he</i> → <i>goes</i>.' }
  ]
 },
 'a1-have': {
  rule: `<p><b>Have got</b> — «у меня есть». По-русски мы говорим «<b>у меня</b> есть машина», а по-английски — «<b>я</b> имею машину»: <i>I’ve got a car.</i> Это британский разговорный вариант. Рядом с ним всегда живёт простое <i>have</i> по правилам Present Simple — значение то же.</p>
<h5>Когда используем</h5>
<ul>
<li>вещи: <i>I’ve got a new phone.</i></li>
<li>родственники, друзья, питомцы: <i>She’s got two sisters and a dog.</i></li>
<li>внешность: <i>He’s got blue eyes.</i> — У него голубые глаза.</li>
<li>болезни: <i>I’ve got a cold / a headache.</i> — У меня простуда / болит голова.</li>
<li>время: <i>Have you got a minute?</i> — У тебя есть минутка?</li>
</ul>
<h5>Формы</h5>
<span class="formula">I / you / we / they have got · he / she / it has got</span>
<div class="tbl"><table><tr><th>Кто</th><th>Утверждение</th><th>Отрицание</th><th>Вопрос</th></tr>
<tr><td>I</td><td><i>I’ve got</i></td><td><i>I haven’t got</i></td><td><i>Have I got…?</i></td></tr>
<tr><td>you</td><td><i>you’ve got</i></td><td><i>you haven’t got</i></td><td><i>Have you got…?</i></td></tr>
<tr><td>he</td><td><i>he’s got</i></td><td><i>he hasn’t got</i></td><td><i>Has he got…?</i></td></tr>
<tr><td>she</td><td><i>she’s got</i></td><td><i>she hasn’t got</i></td><td><i>Has she got…?</i></td></tr>
<tr><td>it</td><td><i>it’s got</i></td><td><i>it hasn’t got</i></td><td><i>Has it got…?</i></td></tr>
<tr><td>we</td><td><i>we’ve got</i></td><td><i>we haven’t got</i></td><td><i>Have we got…?</i></td></tr>
<tr><td>they</td><td><i>they’ve got</i></td><td><i>they haven’t got</i></td><td><i>Have they got…?</i></td></tr></table></div>
<p>Полные формы: <i>I have got, she has got, I have not got</i>. Внимание: здесь <i>she’s got</i> = <i>she <b>has</b> got</i>, а не <i>she is</i>.</p>
<h5>Краткие ответы</h5>
<p>Слово <i>got</i> в кратком ответе не повторяем:</p>
<div class="tbl"><table><tr><th>Вопрос</th><th>Да</th><th>Нет</th></tr>
<tr><td><i>Have I got…?</i></td><td><i>Yes, you have.</i></td><td><i>No, you haven’t.</i></td></tr>
<tr><td><i>Have you got…?</i></td><td><i>Yes, I have.</i></td><td><i>No, I haven’t.</i></td></tr>
<tr><td><i>Has he got…?</i></td><td><i>Yes, he has.</i></td><td><i>No, he hasn’t.</i></td></tr>
<tr><td><i>Has she got…?</i></td><td><i>Yes, she has.</i></td><td><i>No, she hasn’t.</i></td></tr>
<tr><td><i>Has it got…?</i></td><td><i>Yes, it has.</i></td><td><i>No, it hasn’t.</i></td></tr>
<tr><td><i>Have we got…?</i></td><td><i>Yes, we have.</i></td><td><i>No, we haven’t.</i></td></tr>
<tr><td><i>Have they got…?</i></td><td><i>Yes, they have.</i></td><td><i>No, they haven’t.</i></td></tr></table></div>
<h5>Вариант без got: have / do you have</h5>
<p>То же можно сказать через обычное <i>have</i> — с помощником <i>do / does</i>. Так говорят и в Британии, а в Америке это основной вариант:</p>
<div class="tbl"><table><tr><th>Have got</th><th>Have</th></tr>
<tr><td><i>She’s got a car.</i></td><td><i>She has a car.</i></td></tr>
<tr><td><i>I haven’t got a car.</i></td><td><i>I don’t have a car.</i></td></tr>
<tr><td><i>Have you got a car? — Yes, I have.</i></td><td><i>Do you have a car? — Yes, I do.</i></td></tr>
<tr><td><i>Has he got a car? — No, he hasn’t.</i></td><td><i>Does he have a car? — No, he doesn’t.</i></td></tr></table></div>
<div class="note"><p><b>Не смешивайте два варианта:</b> <s>Do you have got…?</s>, <s>I don’t have got</s>, <s>She doesn’t has</s>. Либо <i>Have you got…?</i>, либо <i>Do you have…?</i> И помните: <i>have got</i> — только «иметь». «Завтракать», «принимать душ» — просто <i>have</i>: <i>I have breakfast at 8</i> (не <s>I’ve got breakfast</s>).</p></div>`,
  ex: [['I’ve got two brothers.', 'У меня два брата.'], ['She hasn’t got a cat.', 'У неё нет кошки.'], ['Have you got a pen? — Yes, I have.', 'У тебя есть ручка? — Да.'], ['He’s got a headache.', 'У него болит голова.'], ['Do you have a car? — No, I don’t.', 'У тебя есть машина? — Нет.']],
  q: [
   { p: 'My friend ___ got a new phone.', o: ['have', 'has', 'is'], a: 1, w: '<i>My friend</i> = he/she, поэтому <i>has got</i>.' },
   { p: '___ you got any children?', o: ['Have', 'Has', 'Do'], a: 0, w: 'Вопрос с <i>have got</i>: <i>Have</i> ставим вперёд.' },
   { p: 'We ___ got a garden.', o: ['haven’t', 'hasn’t', 'don’t'], a: 0, w: '<i>We</i> — <i>have</i>, отрицание <i>haven’t</i>.' },
   { p: 'Have you got a pen? — Yes, I ___.', o: ['have got', 'have', 'do'], a: 1, w: 'В кратком ответе <i>got</i> не повторяем: <i>Yes, I have.</i>' },
   { p: '___ your brother have a car?', o: ['Has', 'Does', 'Do'], a: 1, w: 'Вариант без <i>got</i> строится как Present Simple: <i>Does he have…?</i>' },
   { p: 'He ___ got blue eyes.', gap: ['has', '’s', "'s"], w: 'С <i>he</i> — <i>has got</i>.' }
  ]
 },
 'a1-there': {
  rule: `<p><b>There is / There are</b> — «есть, имеется, находится» где-то. Так сообщают, что что-то <b>существует</b> в каком-то месте, обычно упоминая это впервые. По-русски мы начинаем с места («В комнате есть диван»), а по-английски — с <i>there is</i>, а место ставим в конец: <i>There is a sofa <b>in the room</b>.</i></p>
<h5>Когда используем</h5>
<ul>
<li>описываем комнату, квартиру, город: <i>There are two bedrooms in my flat.</i></li>
<li>сообщаем, что что-то есть рядом: <i>There’s a bank near here.</i> — Рядом есть банк.</li>
<li>спрашиваем, есть ли что-то: <i>Is there a lift?</i></li>
<li>говорим о количестве: <i>There are 12 students in our group.</i></li>
</ul>
<h5>Формы</h5>
<span class="formula">There is + ед. число / неисчисляемое · There are + мн. число</span>
<div class="tbl"><table><tr><th></th><th>is (один / неисчисляемое)</th><th>are (несколько)</th></tr>
<tr><td>Утверждение</td><td><i>There is (There’s) a café. There’s some milk.</i></td><td><i>There are two cafés. There are some eggs.</i></td></tr>
<tr><td>Отрицание</td><td><i>There isn’t a café. There isn’t any milk.</i></td><td><i>There aren’t any cafés.</i></td></tr>
<tr><td>Вопрос</td><td><i>Is there a café? Is there any milk?</i></td><td><i>Are there any cafés?</i></td></tr></table></div>
<ul>
<li>в отрицаниях и вопросах с множественным числом и неисчисляемыми обычно добавляем <i>any</i>, в утверждении — <i>some</i> или число</li>
<li>отрицание можно сказать и через <i>no</i>: <i>There’s no milk. There are no cafés.</i></li>
<li>при перечислении глагол выбираем по первому предмету: <i>There <b>is</b> a table and two chairs.</i></li>
<li>«сколько?»: <i>How many rooms <b>are there</b>?</i></li>
</ul>
<h5>Краткие ответы</h5>
<div class="tbl"><table><tr><th>Вопрос</th><th>Да</th><th>Нет</th></tr>
<tr><td><i>Is there…?</i></td><td><i>Yes, there is.</i></td><td><i>No, there isn’t.</i></td></tr>
<tr><td><i>Are there…?</i></td><td><i>Yes, there are.</i></td><td><i>No, there aren’t.</i></td></tr></table></div>
<p>В кратком «да» не сокращаем: <i>Yes, there is</i> (не <s>Yes, there’s</s>).</p>
<div class="note"><p><b>There is или it is?</b> <i>There is</i> сообщает, что что-то есть; <i>it is</i> рассказывает о предмете, который уже назван: <i><b>There’s</b> a new café in our street. <b>It’s</b> very nice.</i> И не переводите дословно с русского: <s>In the room is a sofa</s> → <i>There is a sofa in the room.</i></p></div>`,
  ex: [['There’s a bank near my house.', 'Рядом с моим домом есть банк.'], ['There are three bedrooms in the flat.', 'В квартире три спальни.'], ['There isn’t any bread.', 'Хлеба нет.'], ['Are there any shops near here? — Yes, there are.', 'Здесь рядом есть магазины? — Да.'], ['Is there a lift? — No, there isn’t.', 'Здесь есть лифт? — Нет.']],
  q: [
   { p: 'There ___ two cafés in our street.', o: ['is', 'are', 'have'], a: 1, w: 'Кафе два — множественное число, поэтому <i>are</i>.' },
   { p: '___ a supermarket near here?', o: ['Is there', 'There is', 'Are there'], a: 0, w: 'В вопросе <i>is</i> ставим вперёд: <i>Is there…?</i>' },
   { p: 'There ___ any milk in the fridge.', o: ['isn’t', 'aren’t', 'not'], a: 0, w: '<i>Milk</i> не считается по штукам — глагол в единственном числе: <i>isn’t</i>.' },
   { p: 'Are there any eggs? — No, there ___.', o: ['isn’t', 'aren’t', 'not'], a: 1, w: 'Вопрос с <i>are</i> — в ответе <i>aren’t</i>.' },
   { p: 'There ___ a sofa and two armchairs in the room.', o: ['is', 'are', 'be'], a: 0, w: 'При перечислении смотрим на первый предмет: <i>a sofa</i> — <i>is</i>.' },
   { p: 'There ___ a lot of people in the park.', gap: ['are'], w: '<i>People</i> — множественное число.' }
  ]
 },
 'a1-a': {
  rule: `<p><b>Неопределённый артикль a / an</b> произошёл от слова <i>one</i> — «один». Он говорит: «<b>какой-то, один из многих</b>, неважно какой именно». В русском такого слова нет, поэтому его легко забыть.</p>
<h5>A или an?</h5>
<span class="formula">a + согласный звук · an + гласный звук</span>
<p>Важен <b>звук</b>, а не буква:</p>
<ul>
<li><i><b>a</b> book, <b>a</b> dog, <b>a</b> university</i> (произносится [ju:] — звук «й», он согласный), <i><b>a</b> European city</i></li>
<li><i><b>an</b> apple, <b>an</b> egg, <b>an</b> orange, <b>an</b> hour</i> (буква <i>h</i> не читается, слово начинается с гласного звука), <i><b>an</b> honest man</i></li>
</ul>
<p>Если перед существительным есть прилагательное, смотрим на первое слово: <i><b>an</b> apple</i>, но <i><b>a</b> big apple</i>; <i><b>a</b> car</i>, но <i><b>an</b> old car</i>.</p>
<h5>Когда ставим a / an</h5>
<ul>
<li><b>Упоминаем впервые</b>, собеседник ещё не знает, о чём речь: <i>I saw <b>a</b> cat in the garden.</i> — Я видела (какую-то) кошку в саду.</li>
<li><b>Профессия или кто человек такой</b>: <i>I’m <b>a</b> teacher. She’s <b>an</b> engineer. He’s <b>a</b> good friend.</i> (В русском — «Я учитель», без всякого слова.)</li>
<li><b>Описываем предмет, относим к группе</b>: <i>It’s <b>a</b> nice day. This is <b>a</b> pen. A dolphin is <b>an</b> animal.</i></li>
<li><b>После there is и have got</b>: <i>There’s <b>a</b> park near my house. I’ve got <b>a</b> brother.</i></li>
<li><b>В значении «один», «в»</b>: <i><b>a</b> cup of tea, <b>a</b> hundred, twice <b>a</b> week</i> (дважды в неделю), <i>50 km <b>an</b> hour</i>.</li>
<li><b>В восклицаниях с what</b>: <i>What <b>a</b> beautiful view! What <b>a</b> pity!</i></li>
</ul>
<h5>Когда a / an НЕ ставим</h5>
<ul>
<li>с <b>множественным числом</b>: <i>a book</i>, но <i>books</i> (<s>a books</s>); <i>I’ve got <b>two</b> brothers.</i></li>
<li>с <b>неисчисляемыми</b> существительными — тем, что нельзя посчитать по штукам: <i>water, milk, music, money, information, advice</i>. Нельзя <s>a water</s>, говорим <i>some water</i> или <i>a glass of water</i>.</li>
<li>если перед словом уже есть <i>my, your, this, that</i>: <i>my car</i> (не <s>a my car</s>).</li>
<li>с именами, названиями городов и большинства стран: <i>Anna, London, Russia</i>.</li>
</ul>
<div class="note"><p><b>Как проверить:</b> если по-русски можно добавить «один», «какой-то» или «некий» — скорее всего, нужен <i>a / an</i>. Если подходит «этот, тот самый» — нужен <i>the</i> (см. следующую тему).</p></div>`,
  ex: [['I’m a teacher.', 'Я учитель.'], ['I’ve got an idea!', 'У меня есть идея!'], ['There’s a new café in our street.', 'На нашей улице есть новое кафе.'], ['I go to the gym three times a week.', 'Я хожу в спортзал три раза в неделю.'], ['What a lovely dress!', 'Какое чудесное платье!']],
  q: [
   { p: 'She eats ___ apple every day.', o: ['a', 'an', 'the'], a: 1, w: '<i>Apple</i> начинается с гласного звука — <i>an</i>.' },
   { p: 'He is ___ engineer.', o: ['a', 'an', '—'], a: 1, w: 'Профессия — с <i>a/an</i>; <i>engineer</i> начинается с гласного звука.' },
   { p: 'My sister studies at ___ university.', o: ['a', 'an', '—'], a: 0, w: '<i>University</i> произносится с [ju:] — согласный звук, поэтому <i>a</i>.' },
   { p: 'I’d like ___ water, please.', o: ['a', 'some', 'an'], a: 1, w: '<i>Water</i> неисчисляемое — <i>a</i> не ставим, говорим <i>some water</i>.' },
   { p: 'We have English twice ___ week.', o: ['a', 'the', '—'], a: 0, w: '«Дважды в неделю» — <i>twice a week</i>, здесь <i>a</i> значит «в, за одну».' },
   { p: 'It’s ___ hour from here. (an / a)', gap: ['an'], w: 'В <i>hour</i> буква <i>h</i> не читается, слово начинается с гласного звука — <i>an hour</i>.' }
  ]
 },
 'a1-the': {
  rule: `<p><b>Определённый артикль the</b> произошёл от слова <i>that</i> — «тот». Он говорит: «<b>тот самый, конкретный</b>, мы оба понимаем, о чём речь». Перед гласным звуком <i>the</i> произносится [ði], перед согласным — [ðə], а пишется одинаково.</p>
<span class="formula">the + любое существительное: ед. число, мн. число, неисчисляемое</span>
<h5>Когда ставим the</h5>
<ul>
<li><b>Уже говорили об этом</b>: <i>I’ve got <b>a</b> dog and <b>a</b> cat. <b>The</b> dog is black, and <b>the</b> cat is white.</i> Сначала <i>a</i> (новое), потом <i>the</i> (уже знакомое).</li>
<li><b>Понятно из ситуации</b>, какой именно предмет: <i>Close <b>the</b> door, please.</i> (дверь в этой комнате), <i>Where’s <b>the</b> bathroom?</i>, <i>Pass me <b>the</b> salt.</i></li>
<li><b>Предмет уточнён</b> — сказано, какой именно: <i><b>the</b> man <b>in the red jacket</b>, <b>the</b> book <b>on the table</b>, <b>the</b> coffee <b>I bought yesterday</b></i>.</li>
<li><b>Он единственный в своём роде</b>: <i><b>the</b> sun, <b>the</b> moon, <b>the</b> sky, <b>the</b> world, <b>the</b> Internet, <b>the</b> President</i>.</li>
<li><b>Превосходная степень и порядковые числительные</b>: <i><b>the</b> best, <b>the</b> biggest, <b>the</b> first, <b>the</b> last, <b>the</b> same</i>.</li>
<li><b>Устойчивые выражения</b>: <i>in <b>the</b> morning / afternoon / evening, go to <b>the</b> cinema / theatre, listen to <b>the</b> radio, play <b>the</b> guitar / piano</i>.</li>
<li><b>Некоторые географические названия</b>: моря, реки, океаны (<i>the Volga, the Black Sea</i>), горные цепи (<i>the Alps</i>), страны со словами <i>States, Kingdom</i> или во множественном числе (<i>the USA, the UK, the Netherlands</i>).</li>
</ul>
<h5>Когда the НЕ ставим</h5>
<ul>
<li>говорим <b>вообще</b>, о всех предметах такого рода: <i>I like <b>cats</b>. <b>Music</b> makes me happy. <b>Coffee</b> is expensive.</i> Сравните: <i>I like <b>the</b> music in this café.</i> — именно эту музыку.</li>
<li>имена, большинство стран и городов, улицы: <i>Anna, Russia, Moscow, Oxford Street</i>.</li>
<li>дни недели, месяцы, приёмы пищи: <i>on Monday, in May, have breakfast</i>.</li>
<li>в выражениях <i>at home, go home, go to bed, go to work, by bus, watch TV</i>.</li>
</ul>
<div class="note"><p><b>Короткая шпаргалка:</b> <i>a / an</i> — «какой-то, один из», <i>the</i> — «тот самый», без артикля — «вообще, в целом».</p></div>`,
  ex: [['I’ve got a dog. The dog is very big.', 'У меня есть собака. Собака (эта) очень большая.'], ['Close the door, please.', 'Закрой дверь, пожалуйста.'], ['The sun is very hot today.', 'Солнце сегодня очень жаркое.'], ['It’s the best pizza in the city!', 'Это лучшая пицца в городе!'], ['I like music, but I don’t like the music in this café.', 'Я люблю музыку, но мне не нравится музыка в этом кафе.']],
  q: [
   { p: 'Look at ___ moon! It’s beautiful.', o: ['a', 'an', 'the'], a: 2, w: 'Луна одна — <i>the moon</i>.' },
   { p: 'Can you open ___ window, please?', o: ['a', 'the', '—'], a: 1, w: 'Из ситуации понятно, какое окно — вот это, в комнате: <i>the</i>.' },
   { p: 'She is ___ best student in our group.', o: ['a', 'the', '—'], a: 1, w: 'Превосходная степень — всегда с <i>the</i>.' },
   { p: 'I love ___ chocolate.', o: ['the', 'a', '—'], a: 2, w: 'Говорим о шоколаде вообще — без артикля.' },
   { p: 'My brother plays ___ guitar.', o: ['a', 'the', '—'], a: 1, w: 'Музыкальные инструменты после <i>play</i> — с <i>the</i>.' },
   { p: 'I’ve got a car. ___ car is red.', gap: ['The', 'the'], w: 'Машину уже упомянули — теперь она конкретная: <i>the</i>.' }
  ]
 },
 'a1-plural': {
  rule: `<p><b>Множественное число</b> существительных нужно, когда предметов больше одного. Обычно достаточно добавить <b>-s</b>: <i>a book → two books</i>. Окончание читается как [s] после глухих звуков (<i>cats</i>), [z] после звонких и гласных (<i>dogs, days</i>) и [ɪz] после шипящих и свистящих (<i>buses, watches</i>).</p>
<h5>Правила написания</h5>
<ul>
<li>обычно <b>-s</b>: <i>car → cars, day → days</i></li>
<li><b>-es</b> после <i>s, ss, sh, ch, x</i>: <i>bus → buses, class → classes, dish → dishes, watch → watches, box → boxes</i></li>
<li>после <i>o</i> часто <b>-es</b>: <i>tomato → tomatoes, potato → potatoes</i>, но <i>photo → photos, piano → pianos</i></li>
<li>согласная + <i>y</i> → <b>-ies</b>: <i>city → cities, baby → babies</i>; гласная + <i>y</i> → просто -s: <i>boy → boys, key → keys</i></li>
<li><i>f / fe</i> → <b>-ves</b>: <i>knife → knives, wife → wives, leaf → leaves, shelf → shelves</i></li>
</ul>
<h5>Исключения — их нужно запомнить</h5>
<div class="tbl"><table><tr><th>Один</th><th>Много</th></tr>
<tr><td><i>man, woman</i></td><td><i>men, women</i></td></tr>
<tr><td><i>child</i></td><td><i>children</i></td></tr>
<tr><td><i>person</i></td><td><i>people</i></td></tr>
<tr><td><i>foot, tooth</i></td><td><i>feet, teeth</i></td></tr>
<tr><td><i>mouse</i></td><td><i>mice</i></td></tr>
<tr><td><i>fish, sheep</i></td><td><i>fish, sheep</i> (не меняются)</td></tr></table></div>
<h5>Только одно или только другое</h5>
<ul>
<li>только множественное число: <i>clothes, jeans, trousers, glasses</i> (очки), <i>scissors</i> — <i>My jeans <b>are</b> new.</i></li>
<li>неисчисляемые, всегда в единственном числе: <i>money, news, information, advice, furniture, hair</i> — <i>The news <b>is</b> good. Her hair <b>is</b> long</i> (не <s>hairs are</s>).</li>
</ul>
<div class="note"><p><b>После любого числа больше одного — множественное:</b> <i>two cats, five cars, twenty-one years</i>. По-русски «двадцать один год», а <s>twenty-one year</s> — ошибка. И помните: <i>people</i> уже множественное — <i>people <b>are</b></i>, не <s>peoples</s>, <s>people is</s>.</p></div>`,
  ex: [['I’ve got two children.', 'У меня двое детей.'], ['There are many people here.', 'Здесь много людей.'], ['Brush your teeth!', 'Почисти зубы!'], ['We need three boxes.', 'Нам нужны три коробки.'], ['My new jeans are blue.', 'Мои новые джинсы синие.']],
  q: [
   { p: 'Three ___ are waiting for you.', o: ['mans', 'men', 'mens'], a: 1, w: '<i>Man</i> — исключение: <i>men</i>.' },
   { p: 'We visited five ___ in Italy.', o: ['citys', 'cities', 'cityes'], a: 1, w: 'Согласная + <i>y</i> → <i>-ies</i>.' },
   { p: 'How many ___ are in the box?', o: ['watchs', 'watches', 'watch'], a: 1, w: 'После <i>ch</i> добавляем <i>-es</i>.' },
   { p: 'I need two ___ for the salad.', o: ['tomatos', 'tomatoes', 'tomato'], a: 1, w: '<i>Tomato</i> — <i>tomatoes</i>, после <i>o</i> здесь <i>-es</i>.' },
   { p: 'One knife, two ___.', gap: ['knives'], w: '<i>fe</i> → <i>ves</i>: <i>knives</i>.' },
   { p: 'One child, two ___.', gap: ['children'], w: '<i>Child</i> — исключение: <i>children</i>.' }
  ]
 },
 'a1-poss': {
  rule: `<p><b>Притяжательные слова</b> отвечают на вопрос «чей?»: <i>my bag</i> — моя сумка. Они стоят <b>перед существительным</b> и не меняются по роду и числу: <i>my brother, my sister, my friends</i>.</p>
<h5>Притяжательные местоимения</h5>
<div class="tbl"><table><tr><th>Кто</th><th>Чей?</th><th>Пример</th></tr>
<tr><td>I</td><td><i>my</i> — мой, моя, моё, мои</td><td><i>my phone</i></td></tr>
<tr><td>you</td><td><i>your</i> — твой, ваш</td><td><i>your name</i></td></tr>
<tr><td>he</td><td><i>his</i> — его</td><td><i>his car</i></td></tr>
<tr><td>she</td><td><i>her</i> — её</td><td><i>her bag</i></td></tr>
<tr><td>it</td><td><i>its</i> — его, её (о предмете, животном)</td><td><i>The cat likes its toy.</i></td></tr>
<tr><td>we</td><td><i>our</i> — наш</td><td><i>our flat</i></td></tr>
<tr><td>they</td><td><i>their</i> — их</td><td><i>their children</i></td></tr></table></div>
<p>В английском нет слова «свой». «Он любит свою работу» — выбираем по тому, чья она: <i>He loves <b>his</b> job. She loves <b>her</b> job. We love <b>our</b> job.</i></p>
<h5>’s — «принадлежит кому-то»</h5>
<ul>
<li>к имени или существительному добавляем <b>’s</b>: <i>Anna’s phone</i> — телефон Анны, <i>my mum’s car</i>, <i>the teacher’s desk</i></li>
<li>множественное число на -s — только апостроф: <i>my parents’ house</i> — дом моих родителей</li>
<li>множественное без -s — снова <b>’s</b>: <i>children’s toys, women’s clothes</i></li>
<li>владелец стоит <b>первым</b>: «машина Тома» — <i>Tom’s car</i> (не <s>car of Tom</s>, не <s>car Tom’s</s>), и артикль не нужен: не <s>the Tom’s car</s></li>
</ul>
<p>Вопрос «чей?» — <b>Whose</b>: <i>Whose bag is this? — It’s Kate’s.</i></p>
<h5>Не путайте</h5>
<ul>
<li><i>its</i> — «его / её» о предмете, а <i>it’s</i> = <i>it is</i>: <i>It’s a nice hotel. Its rooms are big.</i></li>
<li><i>their</i> — «их», <i>there</i> — «там», <i>they’re</i> = <i>they are</i></li>
<li><i>your</i> — «твой, ваш», <i>you’re</i> = <i>you are</i></li>
</ul>
<div class="note"><p><b>’s бывает трёх видов:</b> <i>Anna<b>’s</b> bag</i> — сумка Анны; <i>Anna<b>’s</b> a teacher</i> — это <i>Anna is</i>; <i>Anna<b>’s</b> got a cat</i> — это <i>Anna has got</i>. Подсказка — следующее слово: если сразу идёт существительное, значит, «чей».</p></div>`,
  ex: [['This is my brother. His name is Max.', 'Это мой брат. Его зовут Макс.'], ['Kate’s flat is small.', 'Квартира Кейт маленькая.'], ['Our teacher is great.', 'Наш преподаватель классный.'], ['She lives with her parents.', 'Она живёт со своими родителями.'], ['Whose keys are these? — They’re Tom’s.', 'Чьи это ключи? — Тома.']],
  q: [
   { p: 'Maria lives with ___ sister.', o: ['his', 'her', 'their'], a: 1, w: 'Мария — она, поэтому <i>her</i>.' },
   { p: 'This is ___ bag.', o: ['Toms', 'Tom’s', 'Tom'], a: 1, w: 'Принадлежность — <i>’s</i>: <i>Tom’s bag</i>.' },
   { p: 'They love ___ dog.', o: ['their', 'there', 'they'], a: 0, w: '«Их» — <i>their</i>. <i>There</i> — «там».' },
   { p: 'The dog is eating ___ food.', o: ['it’s', 'its', 'his'], a: 1, w: '«Свой» о животном — <i>its</i>. <i>It’s</i> = <i>it is</i>.' },
   { p: 'This is my ___ room. (комната родителей)', o: ['parent’s', 'parents’', 'parents’s'], a: 1, w: 'Родителей двое: <i>parents</i> уже на -s, добавляем только апостроф.' },
   { p: 'We like ___ new flat. (наш)', gap: ['our'], w: '«Наш» — <i>our</i>.' }
  ]
 },
 'a1-can': {
  rule: `<p><b>Can</b> — модальный глагол «могу, умею, можно». Сам по себе он действие не называет, а добавляет к другому глаголу значение умения или возможности: <i>I <b>can swim</b>.</i> — Я умею плавать.</p>
<h5>Когда используем</h5>
<ul>
<li>умение: <i>She can speak French.</i> — Она говорит (умеет говорить) по-французски.</li>
<li>возможность: <i>You can buy tickets online.</i> — Билеты можно купить онлайн.</li>
<li>разрешение и запрет: <i>Can I sit here?</i> — Можно здесь сесть? <i>You can’t park here.</i> — Здесь нельзя парковаться.</li>
<li>просьба: <i>Can you help me, please?</i> <i>Can I have a coffee, please?</i></li>
</ul>
<h5>Формы</h5>
<span class="formula">кто + can / can’t + глагол без to · вопрос: Can + кто + глагол?</span>
<div class="tbl"><table><tr><th>Кто</th><th>Утверждение</th><th>Отрицание</th><th>Вопрос</th></tr>
<tr><td>I / you / we / they</td><td><i>I can swim.</i></td><td><i>I can’t swim.</i></td><td><i>Can you swim?</i></td></tr>
<tr><td>he / she / it</td><td><i>She can swim.</i></td><td><i>She can’t swim.</i></td><td><i>Can she swim?</i></td></tr></table></div>
<p><i>Can</i> одинаковое для всех лиц: без -s, без <i>do / does</i> и без <i>to</i> после него. Полная форма отрицания пишется слитно: <i>cannot</i>. С вопросительным словом: <i>What <b>can</b> you cook? Where <b>can</b> I buy a ticket?</i></p>
<h5>Краткие ответы</h5>
<div class="tbl"><table><tr><th>Вопрос</th><th>Да</th><th>Нет</th></tr>
<tr><td><i>Can I…?</i></td><td><i>Yes, you can.</i></td><td><i>No, you can’t.</i></td></tr>
<tr><td><i>Can you…?</i></td><td><i>Yes, I can.</i></td><td><i>No, I can’t.</i></td></tr>
<tr><td><i>Can he…?</i></td><td><i>Yes, he can.</i></td><td><i>No, he can’t.</i></td></tr>
<tr><td><i>Can she…?</i></td><td><i>Yes, she can.</i></td><td><i>No, she can’t.</i></td></tr>
<tr><td><i>Can it…?</i></td><td><i>Yes, it can.</i></td><td><i>No, it can’t.</i></td></tr>
<tr><td><i>Can we…?</i></td><td><i>Yes, we can.</i></td><td><i>No, we can’t.</i></td></tr>
<tr><td><i>Can they…?</i></td><td><i>Yes, they can.</i></td><td><i>No, they can’t.</i></td></tr></table></div>
<h5>Типичные ошибки</h5>
<ul>
<li><s>She cans swim</s>, <s>He can swims</s> → <i>She can swim</i></li>
<li><s>I can to drive</s> → <i>I can drive</i></li>
<li><s>Do you can…?</s>, <s>I don’t can</s> → <i>Can you…?</i>, <i>I can’t</i></li>
</ul>
<div class="note"><p>В русском «умею» и «могу» — разные слова, а в английском оба — <i>can</i>. Следите за произношением: в утверждении <i>can</i> безударное и короткое [kən] — <i>I c’n swim</i>, а <i>can’t</i> всегда под ударением, с долгим звуком [kɑ:nt]. Поэтому «не могу» на слух узнаётся по ударению.</p></div>`,
  ex: [['I can speak two languages.', 'Я говорю на двух языках.'], ['He can’t cook.', 'Он не умеет готовить.'], ['Can you help me? — Sure!', 'Можешь помочь? — Конечно!'], ['Can I pay by card? — Yes, you can.', 'Можно оплатить картой? — Да.'], ['You can’t smoke here.', 'Здесь нельзя курить.']],
  q: [
   { p: 'My grandma ___ use a smartphone.', o: ['can', 'cans', 'can to'], a: 0, w: 'После <i>can</i> — глагол без <i>to</i>, и у самого <i>can</i> нет -s.' },
   { p: '___ you play the guitar?', o: ['Do', 'Can', 'Are'], a: 1, w: 'Вопрос об умении: <i>Can you…?</i>' },
   { p: 'Sorry, I ___ come tomorrow.', o: ['can’t', 'don’t can', 'not can'], a: 0, w: 'Отрицание — <i>can’t</i>, без <i>do</i>.' },
   { p: 'Can your brother drive? — Yes, he ___.', o: ['can', 'cans', 'does'], a: 0, w: 'Краткий ответ повторяет <i>can</i>: <i>Yes, he can.</i>' },
   { p: '___ I open the window? It’s hot.', o: ['Do', 'Can', 'Am'], a: 1, w: 'Просим разрешения — <i>Can I…?</i>' },
   { p: 'She can ___ (swim) very well.', gap: ['swim'], w: 'После <i>can</i> — начальная форма глагола.' }
  ]
 },
 'a1-imp': {
  rule: `<p><b>Повелительное наклонение</b> (imperative) — это просьбы, команды, инструкции, советы, приглашения. Подлежащего нет, глагол в начальной форме стоит первым. Форма одна и для «ты», и для «вы»: <i>Sit down.</i> — Садись / Садитесь.</p>
<h5>Когда используем</h5>
<ul>
<li>инструкции и дорога: <i>Turn left at the bank. Mix the eggs and milk.</i></li>
<li>просьбы: <i>Please close the door.</i></li>
<li>советы и предупреждения: <i>Take an umbrella. Be careful!</i></li>
<li>приглашения и пожелания: <i>Come in! Have a nice day!</i></li>
</ul>
<h5>Формы</h5>
<span class="formula">глагол … · Don’t + глагол … · Let’s + глагол …</span>
<ul>
<li><i><b>Open</b> the window.</i> — Открой окно.</li>
<li><i><b>Don’t</b> open the window.</i> — Не открывай окно. Полная форма <i>Do not</i> — на табличках и в инструкциях: <i>Do not touch.</i></li>
<li><i><b>Be</b> quiet! <b>Don’t be</b> late!</i> — с to be тоже <i>don’t</i> (не <s>Not be late</s>, не <s>Be not late</s>).</li>
<li><i><b>Let’s</b> go! <b>Let’s not</b> wait.</i> — Давай пойдём! Давай не будем ждать. (<i>Let’s = let us</i>)</li>
</ul>
<h5>Как звучать вежливо</h5>
<p>Голый императив может прозвучать резко. Добавьте <i>please</i> в начале или в конце: <i>Please sit down. / Sit down, please.</i> Ещё мягче — вопрос с <i>can</i>: <i>Can you open the window, please?</i></p>
<div class="note"><p><b>Ни подлежащего, ни окончаний:</b> <s>Closes the door</s>, <s>You close the door, please</s> → <i>Close the door, please.</i> И не путайте <i>Let’s</i> и <i>Let</i>: <i>Let’s go</i> — пойдём вместе; <i>Let me help</i> — давай я помогу (позволь мне).</p></div>`,
  ex: [['Turn left at the bank.', 'Поверните налево у банка.'], ['Don’t be late!', 'Не опаздывай!'], ['Let’s have a break.', 'Давай сделаем перерыв.'], ['Please sit down.', 'Садитесь, пожалуйста.'], ['Have a nice weekend!', 'Хороших выходных!']],
  q: [
   { p: '___ the door, please.', o: ['Close', 'Closes', 'You closing'], a: 0, w: 'Просьба — глагол в начальной форме в начале предложения.' },
   { p: '___ touch it! It’s hot!', o: ['No', 'Don’t', 'Not'], a: 1, w: 'Запрет — <i>Don’t</i> + глагол.' },
   { p: '___ go to the cinema tonight!', o: ['Let’s', 'Let', 'We let'], a: 0, w: 'Предложение сделать вместе — <i>Let’s</i>.' },
   { p: '___ late for the lesson!', o: ['Don’t be', 'Not be', 'Don’t'], a: 0, w: 'Запрет с to be: <i>Don’t be…</i>' },
   { p: '___ (не волнуйся), everything is OK.', gap: ['Don’t worry', "Don't worry", 'don’t worry', "don't worry"], w: '<i>Don’t</i> + <i>worry</i>.' }
  ]
 },
 'a1-this': {
  rule: `<p><b>This, that, these, those</b> — указательные слова «этот, тот, эти, те». Они показывают, <b>близко или далеко</b> предмет и <b>один он или их много</b>.</p>
<div class="tbl"><table><tr><th></th><th>Один</th><th>Много</th></tr>
<tr><td>Близко (здесь)</td><td><i>this</i> — этот, эта, это</td><td><i>these</i> — эти</td></tr>
<tr><td>Далеко (там)</td><td><i>that</i> — тот, та, то</td><td><i>those</i> — те</td></tr></table></div>
<h5>Как используем</h5>
<ul>
<li>перед существительным: <i><b>this</b> bag, <b>these</b> bags, <b>that</b> house, <b>those</b> houses</i></li>
<li>вместо существительного: <i><b>This</b> is my bag. What’s <b>that</b>?</i> — Что это (там)?</li>
<li>глагол согласуем: <i>This <b>is</b>… · These <b>are</b>… · That <b>is</b> (That’s)… · Those <b>are</b>…</i></li>
<li>представляем человека: <i><b>This is</b> my friend Lena.</i>; по телефону: <i>Hi, <b>this is</b> Tom.</i></li>
<li>о времени: <i>this week, this morning</i> — на этой неделе, сегодня утром; <i>that day</i> — в тот день</li>
<li><i>that</i> — о том, что только что сказал собеседник: <i>That’s great! That’s right.</i></li>
</ul>
<p>В ответе на вопрос с <i>this / that</i> используем <i>it</i>, с <i>these / those</i> — <i>they</i>: <i>Is this your phone? — Yes, <b>it</b> is. Are those your keys? — No, <b>they</b> aren’t.</i></p>
<div class="note"><p>По-русски мы говорим «это» обо всём: «Это мои ключи». В английском для нескольких предметов нужно <i>these / those</i>: <i><b>These are</b> my keys</i> (не <s>This is my keys</s>, не <s>This are</s>). Сокращение есть только у <i>that’s</i>; <s>this’s</s> не пишут.</p></div>`,
  ex: [['This coffee is very good.', 'Этот кофе очень вкусный.'], ['Who are those people?', 'Кто те люди?'], ['I like these shoes.', 'Мне нравятся эти туфли.'], ['This is my friend Max.', 'Это мой друг Макс.'], ['Is that your car? — Yes, it is.', 'Это (вон там) твоя машина? — Да.']],
  q: [
   { p: '___ are my children, Tim and Lucy.', o: ['This', 'These', 'That'], a: 1, w: 'Детей двое, и они рядом — <i>these</i>.' },
   { p: 'Look at ___ mountain over there!', o: ['this', 'that', 'those'], a: 1, w: 'Одна гора, далеко (<i>over there</i>) — <i>that</i>.' },
   { p: '___ shoes are too small for me. (в руках)', o: ['These', 'This', 'That'], a: 0, w: 'Туфли — много, близко: <i>these</i>.' },
   { p: 'Is this your pen? — Yes, ___ is.', o: ['this', 'it', 'that'], a: 1, w: 'В кратком ответе <i>this / that</i> заменяем на <i>it</i>.' },
   { p: '___ is my friend Anna. (представляем)', gap: ['This'], w: 'Представляем человека — <i>This is…</i>' }
  ]
 },
 'a1-prep': {
  rule: `<p><b>Предлоги места</b> отвечают на вопрос «где?» и стоят перед существительным: <i><b>on</b> the table</i> — на столе. В русском после предлога меняется окончание слова, а в английском слово остаётся прежним — работает только предлог.</p>
<h5>Основные предлоги</h5>
<div class="tbl"><table><tr><th>Предлог</th><th>Значение</th><th>Пример</th></tr>
<tr><td><i>in</i></td><td>в, внутри</td><td><i>The keys are in my bag.</i></td></tr>
<tr><td><i>on</i></td><td>на (поверхности)</td><td><i>The book is on the table.</i></td></tr>
<tr><td><i>under</i></td><td>под</td><td><i>The cat is under the bed.</i></td></tr>
<tr><td><i>above</i></td><td>над</td><td><i>The lamp is above the table.</i></td></tr>
<tr><td><i>next to</i></td><td>рядом с</td><td><i>The bank is next to the café.</i></td></tr>
<tr><td><i>near</i></td><td>недалеко от</td><td><i>I live near the station.</i></td></tr>
<tr><td><i>between</i></td><td>между</td><td><i>The chemist’s is between the bank and the café.</i></td></tr>
<tr><td><i>behind</i></td><td>за, позади</td><td><i>The garden is behind the house.</i></td></tr>
<tr><td><i>in front of</i></td><td>перед</td><td><i>There’s a car in front of the house.</i></td></tr>
<tr><td><i>opposite</i></td><td>напротив</td><td><i>We live opposite the park.</i></td></tr></table></div>
<h5>In, on или at?</h5>
<ul>
<li><b>in</b> — внутри пространства: <i>in the room, in the car, in the park, in Moscow, in Russia</i></li>
<li><b>on</b> — на поверхности: <i>on the wall, on the floor, on the second floor</i> (на втором этаже); а также <i>on the bus / train, on the left / right</i></li>
<li><b>at</b> — в точке, в месте, где что-то делают: <i>at the bus stop, at the door, at the station</i>; устойчивые: <i>at home, at work, at school, at university</i></li>
</ul>
<h5>Частые ошибки</h5>
<ul>
<li><s>next the bank</s> → <i>next <b>to</b> the bank</i>; <s>in front the house</s> → <i>in front <b>of</b> the house</i></li>
<li><s>opposite of the park</s> → <i>opposite the park</i></li>
<li><s>in home</s> → <i>at home</i></li>
</ul>
<div class="note"><p><b>«На» — не всегда on.</b> «На работе» — <i>at work</i>, «на остановке» — <i>at the bus stop</i>, «на фото» — <i>in the photo</i>, «на улице Ленина» — <i>in Lenin Street</i> (американцы скажут <i>on</i>). Такие сочетания лучше учить целиком.</p></div>`,
  ex: [['The keys are on the table.', 'Ключи на столе.'], ['The cat is under the bed.', 'Кошка под кроватью.'], ['The pharmacy is between the bank and the café.', 'Аптека между банком и кафе.'], ['There’s a bus stop opposite my house.', 'Напротив моего дома есть остановка.'], ['I’m at home now.', 'Я сейчас дома.']],
  q: [
   { p: 'Your phone is ___ your bag.', o: ['in', 'on', 'at'], a: 0, w: 'Внутри сумки — <i>in</i>.' },
   { p: 'There’s a picture ___ the wall.', o: ['in', 'on', 'under'], a: 1, w: 'На поверхности стены — <i>on</i>.' },
   { p: 'I’m ___ work now. Call me later.', o: ['in', 'on', 'at'], a: 2, w: 'Устойчивое сочетание — <i>at work</i>.' },
   { p: 'Wait for me ___ the bus stop.', o: ['in', 'on', 'at'], a: 2, w: 'Остановка — точка на карте: <i>at the bus stop</i>.' },
   { p: 'Who is the man ___ this photo?', o: ['on', 'in', 'at'], a: 1, w: '«На фото» по-английски — <i>in the photo</i>.' },
   { p: 'The shop is ___ ___ the post office. (рядом с)', gap: ['next to'], w: '«Рядом с» — <i>next to</i>.' }
  ]
 },
 'a1-qw': {
  rule: `<p><b>Вопросительные слова</b> начинают вопросы, на которые нельзя ответить «да» или «нет». Слово стоит в самом начале, а за ним — обычный порядок вопроса: помощник, подлежащее, глагол.</p>
<span class="formula">вопросительное слово + помощник (am / is / are, do / does, can, was / were) + кто + глагол?</span>
<ul>
<li>с to be: <i>Where <b>are</b> you from? What <b>is</b> your name?</i></li>
<li>с Present Simple: <i>Where <b>do</b> you live? What time <b>does</b> the shop open?</i></li>
<li>с can: <i>What <b>can</b> you cook?</i></li>
<li>с was / were: <i>Where <b>were</b> you yesterday?</i></li>
</ul>
<h5>Основные слова</h5>
<div class="tbl"><table><tr><th>Слово</th><th>Значение</th><th>Пример</th></tr>
<tr><td><i>What</i></td><td>что, какой</td><td><i>What’s your job?</i></td></tr>
<tr><td><i>Where</i></td><td>где, куда</td><td><i>Where are you from?</i></td></tr>
<tr><td><i>When</i></td><td>когда</td><td><i>When is your birthday?</i></td></tr>
<tr><td><i>What time</i></td><td>во сколько</td><td><i>What time do you get up?</i></td></tr>
<tr><td><i>Who</i></td><td>кто</td><td><i>Who is that man?</i></td></tr>
<tr><td><i>Whose</i></td><td>чей</td><td><i>Whose bag is this?</i></td></tr>
<tr><td><i>Which</i></td><td>который (из нескольких)</td><td><i>Which bus goes to the centre?</i></td></tr>
<tr><td><i>Why</i></td><td>почему, зачем</td><td><i>Why are you late? — Because…</i></td></tr>
<tr><td><i>How</i></td><td>как</td><td><i>How are you? How do you get to work?</i></td></tr></table></div>
<h5>Сочетания с how</h5>
<ul>
<li><i>How old</i> — сколько лет: <i>How old is your son?</i></li>
<li><i>How much</i> — сколько (неисчисляемое) и сколько стоит: <i>How much water do you drink? How much is this T-shirt?</i></li>
<li><i>How many</i> — сколько штук, с множественным числом: <i>How many brothers have you got?</i></li>
<li><i>How often</i> — как часто: <i>How often do you go to the gym?</i></li>
<li><i>How long</i> — как долго, какой длины: <i>How long is the film?</i></li>
</ul>
<div class="note"><p><b>Не забывайте помощник.</b> По-русски порядок слов не меняется: «Где ты живёшь?». В английском без <i>do / does</i> нельзя: <s>Where you live?</s> → <i>Where <b>do</b> you live?</i>; <s>What time the film starts?</s> → <i>What time <b>does</b> the film start?</i> Исключение — когда <i>who</i> само спрашивает о подлежащем: <i>Who lives here?</i></p></div>`,
  ex: [['Where are you from?', 'Откуда вы?'], ['How much is this T-shirt?', 'Сколько стоит эта футболка?'], ['Why do you learn English?', 'Почему ты учишь английский?'], ['What time does the shop close?', 'Во сколько закрывается магазин?'], ['How often do you see your parents?', 'Как часто ты видишься с родителями?']],
  q: [
   { p: '___ is your birthday? — In May.', o: ['Where', 'When', 'Who'], a: 1, w: 'Ответ — время, значит <i>When</i>.' },
   { p: '___ is that man? — He’s my boss.', o: ['Who', 'What', 'How'], a: 0, w: 'Спрашиваем о человеке — <i>Who</i>.' },
   { p: 'How ___ brothers have you got?', o: ['much', 'many', 'old'], a: 1, w: 'Братьев можно посчитать — <i>How many</i>.' },
   { p: '___ do you go to the gym? — Three times a week.', o: ['How often', 'How long', 'When'], a: 0, w: 'Ответ — сколько раз, значит <i>How often</i>.' },
   { p: 'Where ___ your sister work?', o: ['do', 'does', 'is'], a: 1, w: '<i>Your sister</i> = she, глагол <i>work</i> — нужен помощник <i>does</i>.' },
   { p: '___ do you live? — In London.', gap: ['Where'], w: 'Спрашиваем о месте — <i>Where</i>.' }
  ]
 }
};
Object.assign(A1_LESSONS, {
 'a1-pron': {
  rule: `<p><b>Личные местоимения</b> — это слова <i>я, ты, он, она, оно, мы, они</i>. Они заменяют имя человека или название предмета, чтобы не повторять его: <i>Tom is my friend. <b>He</b> is from Kazan.</i> Местоимение стоит в начале предложения, перед глаголом: это тот, кто действует или о ком мы говорим.</p>
<h5>Формы</h5>
<div class="tbl"><table><tr><th>Местоимение</th><th>Перевод</th><th>Пример</th></tr>
<tr><td><i>I</i></td><td>я</td><td><i><b>I</b>’m Anna.</i></td></tr>
<tr><td><i>you</i></td><td>ты, вы</td><td><i><b>You</b> are my friend.</i></td></tr>
<tr><td><i>he</i></td><td>он</td><td><i><b>He</b> is a doctor.</i></td></tr>
<tr><td><i>she</i></td><td>она</td><td><i><b>She</b> is at home.</i></td></tr>
<tr><td><i>it</i></td><td>он, она, оно (предмет, животное)</td><td><i><b>It</b> is my bag.</i></td></tr>
<tr><td><i>we</i></td><td>мы</td><td><i><b>We</b> are students.</i></td></tr>
<tr><td><i>they</i></td><td>они</td><td><i><b>They</b> are in the car.</i></td></tr></table></div>
<h5>Важные особенности</h5>
<ul>
<li><i>I</i> всегда пишется с большой буквы, даже в середине предложения. Себя называем вторым: <i>Anna and <b>I</b></i> (не <s>I and Anna</s>).</li>
<li><i>You</i> — и «ты», и «вы», одному человеку и многим. Глагол всегда как во множественном числе: <i>you <b>are</b></i>.</li>
<li>Предметы и животные — <i>it</i>, даже если по-русски они «он» или «она»: <i>Where is my bag? — <b>It</b>’s on the chair.</i> О своих питомцах часто говорят <i>he / she</i>.</li>
<li>Несколько людей или предметов — <i>they</i>: <i>Where are my keys? — <b>They</b>’re in the car.</i></li>
<li><i>It</i> — «пустое» подлежащее для погоды, времени, расстояния: <i><b>It</b>’s cold. <b>It</b>’s 6 o’clock.</i></li>
</ul>
<div class="note"><p><b>Подлежащее пропускать нельзя.</b> По-русски можно сказать «Устал» или «Холодно», а в английском местоимение обязательно: <s>Am tired</s> → <i>I’m tired</i>; <s>Is cold</s> → <i>It’s cold</i>.</p></div>
<p>Формы «меня, его, её, нас, их» (<i>me, him, her, us, them</i>) пройдём позже, в лагере A2, в теме «Object pronouns».</p>`,
  ex: [['This is Tom. He is my neighbour.', 'Это Том. Он мой сосед.'], ['This is my new phone. It’s very small.', 'Это мой новый телефон. Он очень маленький.'], ['Anna and I are friends. We are in the same class.', 'Мы с Анной подруги. Мы в одной группе.'], ['Where are my glasses? — They’re on the table.', 'Где мои очки? — На столе.'], ['Is your sister at home? — No, she’s at work.', 'Твоя сестра дома? — Нет, она на работе.']],
  q: [
   { p: 'This is my mum. ___ is a nurse.', o: ['He', 'She', 'It'], a: 1, w: 'Мама — она: <i>she</i>.' },
   { p: 'Where is the cat? ___ is in the garden.', o: ['He', 'She', 'It'], a: 2, w: 'Животное без имени — <i>it</i>.' },
   { p: 'Max and Kate are my friends. ___ are from London.', o: ['We', 'They', 'You'], a: 1, w: 'Макс и Кейт — они: <i>they</i>.' },
   { p: 'This is my bag. ___ is new.', o: ['He', 'She', 'It'], a: 2, w: 'Предмет — <i>it</i>, хотя по-русски сумка «она».' },
   { p: 'You and I are in the same group. ___ are classmates.', o: ['They', 'We', 'You'], a: 1, w: '«Ты и я» — это мы: <i>we</i>.' },
   { p: 'My brother and ___ go to the gym. (я)', gap: ['I'], w: '«Я» в роли подлежащего — <i>I</i>, всегда с большой буквы.' }
  ]
 },
 'a1-adj': {
  rule: `<p><b>Прилагательное</b> описывает предмет или человека — какой он (<i>big, new, happy</i>). В отличие от русского, английское прилагательное <b>никогда не меняется</b>: ни по роду, ни по числу, ни по падежу.</p>
<span class="formula">a big house · big houses · a big car — всегда big</span>
<p>Сравните: «новый дом, новая машина, новые туфли» — <i>a new house, a new car, new shoes</i>.</p>
<h5>Где стоит</h5>
<ul>
<li><b>перед существительным</b>: <i>a <b>red</b> car, an <b>old</b> friend, <b>beautiful</b> flowers</i></li>
<li><b>после to be</b>, а также после <i>look, feel</i>: <i>The car <b>is red</b>. You <b>look tired</b>. I <b>feel happy</b>.</i></li>
<li>с усилителями <i>very, really, quite</i>: <i>a <b>very</b> nice day, It’s <b>really</b> cold.</i></li>
</ul>
<h5>Артикль и прилагательное</h5>
<p>Артикль стоит перед прилагательным, и <i>a / an</i> выбираем по его первому звуку: <i>an apple</i>, но <i>a big apple</i>; <i>a car</i>, но <i>an old car</i>. Если прилагательное стоит после глагола без существительного, артикля нет: <i>It’s <b>a</b> nice flat.</i> — <i>The flat is nice.</i></p>
<h5>Несколько прилагательных</h5>
<p>Обычно сначала мнение, потом размер, возраст, цвет: <i>a <b>nice big old</b> house, a <b>small black</b> cat</i>. Если прилагательные стоят после глагола, перед последним ставим <i>and</i>: <i>The room is small <b>and</b> dark.</i></p>
<h5>Пары-антонимы для начала</h5>
<p><i>big — small, long — short, new — old, young — old, good — bad, hot — cold, cheap — expensive, easy — difficult, happy — sad, fast — slow</i>. Обратите внимание: <i>old</i> о вещи — противоположность <i>new</i>, о человеке — <i>young</i>.</p>
<div class="note"><p><b>Частые ошибки:</b> прилагательное после существительного (<s>a car red</s>), с окончанием -s (<s>reds cars</s>), без глагола to be (<s>The film interesting</s> → <i>The film <b>is</b> interesting</i>). Русское «Интересный фильм!» в английском — <i>It’s an interesting film!</i></p></div>`,
  ex: [['She has got long hair.', 'У неё длинные волосы.'], ['These shoes are new.', 'Эти туфли новые.'], ['It’s an interesting book.', 'Это интересная книга.'], ['You look tired.', 'Ты выглядишь усталым.'], ['We live in a small old house.', 'Мы живём в маленьком старом доме.']],
  q: [
   { p: 'I’ve got a ___.', o: ['car new', 'new car', 'news car'], a: 1, w: 'Прилагательное — перед существительным и без окончаний.' },
   { p: 'These apples are very ___.', o: ['goods', 'good', 'a good'], a: 1, w: 'Прилагательное не получает -s во множественном числе.' },
   { p: 'He lives in ___ old flat.', o: ['a', 'an', '—'], a: 1, w: '<i>Old</i> начинается с гласного звука — <i>an</i>.' },
   { p: 'The film ___.', o: ['interesting', 'is interesting', 'interestings'], a: 1, w: 'После существительного нужен глагол to be: <i>The film is interesting.</i>' },
   { p: 'She has got a ___ cat.', o: ['black small', 'small black', 'smalls black'], a: 1, w: 'Размер перед цветом: <i>a small black cat</i>.' },
   { p: 'They are ___ (happy) children.', gap: ['happy'], w: 'Прилагательное не меняется: <i>happy children</i>.' }
  ]
 },
 'a1-time': {
  rule: `<p>Как сказать, <b>который час</b>, назвать <b>дату</b> и выбрать предлог времени <i>at / on / in</i>.</p>
<h5>Который час?</h5>
<p>Спрашиваем: <i>What time is it?</i> или <i>What’s the time?</i> Отвечаем с <i>It’s…</i>:</p>
<ul>
<li>ровно: <i>It’s seven <b>o’clock</b></i> (7:00)</li>
<li>минуты после часа — <b>past</b>: <i>ten past three</i> (3:10), <i>quarter past six</i> (6:15), <i>half past eight</i> (8:30)</li>
<li>минуты до часа — <b>to</b>: <i>twenty to five</i> (4:40), <i>quarter to nine</i> (8:45)</li>
<li>цифрами — тоже правильно: <i>three ten, eight thirty, eight forty-five</i></li>
<li><i>a.m.</i> — до полудня, <i>p.m.</i> — после: <i>7 a.m.</i> (7 утра), <i>7 p.m.</i> (7 вечера). 24-часовой формат в речи почти не используют.</li>
</ul>
<p>«Во сколько?» — <i>What time…?</i>: <i>What time does the film start? — At eight.</i></p>
<h5>Даты</h5>
<p>Числа месяца — порядковыми числительными: <i>first, second, third, fourth… twenty-first, thirty-first</i>. Пишем <i>5 May</i> или <i>5th May</i>, говорим <i>the fifth of May</i> (американцы: <i>May fifth</i>). Месяцы и дни недели всегда с большой буквы: <i>Monday, June</i>.</p>
<h5>Предлоги at, on, in</h5>
<div class="tbl"><table><tr><th>Предлог</th><th>С чем</th><th>Примеры</th></tr>
<tr><td><b>at</b></td><td>точное время и некоторые выражения</td><td><i>at 7 o’clock, at noon, at midnight, at night, at the weekend</i></td></tr>
<tr><td><b>on</b></td><td>дни недели и даты</td><td><i>on Monday, on 5 May, on my birthday, on Friday evening</i></td></tr>
<tr><td><b>in</b></td><td>месяцы, годы, времена года, части дня</td><td><i>in June, in 2025, in winter, in the morning / afternoon / evening</i></td></tr></table></div>
<p>Без предлога: <i>today, tomorrow, yesterday, every day, this / next / last week</i> — <i>See you <b>next</b> Monday</i> (не <s>on next Monday</s>).</p>
<div class="note"><p><b>Утро понедельника:</b> <i>in the morning</i>, но <i>on Monday morning</i> — если назван день, побеждает <i>on</i>. И запомните пару: <i>in the evening</i>, но <i>at night</i>. В американском английском — <i>on the weekend</i>.</p></div>`,
  ex: [['The lesson starts at 6 o’clock.', 'Урок начинается в 6 часов.'], ['My birthday is on the third of March.', 'Мой день рождения третьего марта.'], ['I go jogging in the morning.', 'Я бегаю по утрам.'], ['What time is it? — It’s quarter to ten.', 'Который час? — Без четверти десять.'], ['We don’t work at the weekend.', 'Мы не работаем по выходным.']],
  q: [
   { p: 'See you ___ Friday!', o: ['in', 'on', 'at'], a: 1, w: 'Дни недели — с <i>on</i>.' },
   { p: 'The film starts ___ 8:30.', o: ['at', 'on', 'in'], a: 0, w: 'Точное время — <i>at</i>.' },
   { p: '8:30 — it’s ___.', o: ['half past eight', 'half eight past', 'thirty to eight'], a: 0, w: '30 минут — <i>half past</i> + час.' },
   { p: '4:45 — it’s ___.', o: ['quarter to five', 'quarter past four', 'quarter to four'], a: 0, w: 'До пяти осталось 15 минут — <i>quarter to five</i>.' },
   { p: 'I was born ___ 1995.', o: ['at', 'on', 'in'], a: 2, w: 'Годы — с <i>in</i>.' },
   { p: 'Christmas is ___ December.', gap: ['in'], w: 'Месяцы — с <i>in</i>.' }
  ]
 },
 'a1-like': {
  rule: `<p><b>Like / love / hate</b> — говорим о том, что нравится или не нравится <b>вообще, всегда</b>. Это обычные глаголы в Present Simple: <i>she like<b>s</b>, I don’t like, do you like?</i> А <b>would like</b> — вежливое «хотел бы» сейчас или в конкретный раз.</p>
<h5>От «обожаю» до «терпеть не могу»</h5>
<p><i>love</i> (обожаю) → <i>really like</i> (очень нравится) → <i>like</i> (нравится) → <i>don’t mind</i> (ничего не имею против) → <i>don’t like</i> (не нравится) → <i>hate</i> (терпеть не могу)</p>
<h5>Что ставим после like / love / hate</h5>
<ul>
<li>существительное: <i>I like <b>tea</b>. She loves <b>dogs</b>.</i> Говоря о чём-то вообще, исчисляемые ставим во множественное: <i>I like cats</i> (не <s>I like cat</s>)</li>
<li>местоимение: <i>I like <b>him</b>. Do you like <b>it</b>?</i></li>
<li>глагол с <b>-ing</b>: <i>I like <b>reading</b>. They hate <b>waiting</b>.</i></li>
</ul>
<p>Правописание -ing: <i>dance → dancing</i> (немое <i>e</i> выпадает), <i>swim → swimming, run → running</i> (короткий глагол: согласная удваивается).</p>
<h5>Формы</h5>
<div class="tbl"><table><tr><th></th><th>I / you / we / they</th><th>he / she / it</th></tr>
<tr><td>Утверждение</td><td><i>I like jazz.</i></td><td><i>She likes jazz.</i></td></tr>
<tr><td>Отрицание</td><td><i>I don’t like jazz.</i></td><td><i>She doesn’t like jazz.</i></td></tr>
<tr><td>Вопрос и ответ</td><td><i>Do you like jazz? — Yes, I do. / No, I don’t.</i></td><td><i>Does she like jazz? — Yes, she does. / No, she doesn’t.</i></td></tr></table></div>
<h5>Would like</h5>
<span class="formula">I’d like + существительное · I’d like + to + глагол</span>
<p>Форма одна для всех: <i>I’d / you’d / he’d / she’d / we’d / they’d like</i> (<i>’d</i> = <i>would</i>). Вопрос — <i>Would you like…?</i></p>
<ul>
<li>просьба, заказ: <i>I’d like a coffee, please.</i> <i>I’d like to book a table.</i></li>
<li>предложение: <i>Would you like some tea? — Yes, please. / No, thank you.</i></li>
<li>приглашение: <i>Would you like to come with us? — Yes, I’d love to!</i></li>
</ul>
<div class="note"><p><b>Like или would like?</b> <i>Do you like tea?</i> — Ты любишь чай (вообще)? <i>Would you like a tea?</i> — Хочешь чаю (сейчас)? После <i>would like</i> нужен <i>to</i>: <i>I’d like <b>to</b> go</i> (не <s>I’d like go</s>, не <s>I’d like going</s>). В кафе и магазине <i>I’d like</i> звучит вежливее, чем <i>I want</i>.</p></div>`,
  ex: [['I love travelling.', 'Обожаю путешествовать.'], ['He doesn’t like getting up early.', 'Он не любит рано вставать.'], ['Do you like jazz? — Yes, I do.', 'Ты любишь джаз? — Да.'], ['I’d like a table for two, please.', 'Столик на двоих, пожалуйста.'], ['Would you like some cake? — Yes, please!', 'Хочешь торта? — Да, пожалуйста!']],
  q: [
   { p: 'My dad likes ___ football.', o: ['watch', 'watching', 'watches'], a: 1, w: 'После <i>like</i> — глагол с <i>-ing</i>.' },
   { p: '— What can I get you? — I ___ a glass of water, please.', o: ['like', '’d like', 'liking'], a: 1, w: 'Вежливая просьба сейчас — <i>I’d like</i>.' },
   { p: 'I’d like ___ Paris one day.', o: ['visit', 'to visit', 'visiting'], a: 1, w: 'После <i>would like</i> — <i>to</i> + глагол.' },
   { p: 'Does your sister like dogs? — No, she ___.', o: ['doesn’t', 'don’t', 'isn’t'], a: 0, w: '<i>Like</i> — обычный глагол: вопрос с <i>does</i>, ответ <i>No, she doesn’t.</i>' },
   { p: 'Would you like some tea? — Yes, ___.', o: ['I like', 'please', 'I’d like'], a: 1, w: 'На предложение отвечаем <i>Yes, please</i> или <i>No, thank you</i>.' },
   { p: 'She hates ___ (clean) the flat.', gap: ['cleaning'], w: '<i>hate</i> + <i>-ing</i>: <i>cleaning</i>.' }
  ]
 },
 'a1-conj': {
  rule: `<p><b>Союзы</b> (слова-связки) соединяют слова и короткие фразы в одно предложение. Без них речь звучит как список: <i>I was tired. I went to bed.</i> → <i>I was tired, <b>so</b> I went to bed.</i></p>
<h5>Основные союзы</h5>
<div class="tbl"><table><tr><th>Союз</th><th>Значение</th><th>Пример</th></tr>
<tr><td><i>and</i></td><td>и (добавляем)</td><td><i>I’ve got a brother and a sister.</i></td></tr>
<tr><td><i>but</i></td><td>но, а (противопоставление)</td><td><i>It’s small but nice.</i></td></tr>
<tr><td><i>or</i></td><td>или (выбор)</td><td><i>Tea or coffee?</i></td></tr>
<tr><td><i>because</i></td><td>потому что (причина)</td><td><i>I’m happy because it’s Friday.</i></td></tr>
<tr><td><i>so</i></td><td>поэтому, так что (результат)</td><td><i>It was late, so we took a taxi.</i></td></tr></table></div>
<h5>Как используем</h5>
<ul>
<li><b>and</b> — добавляем похожее: <i>I like swimming <b>and</b> running.</i> В перечислении — только перед последним: <i>bread, milk <b>and</b> eggs</i>.</li>
<li><b>but</b> — противоположное или неожиданное: <i>The hotel was cheap <b>but</b> very clean.</i> Русское «а» при сравнении часто тоже <i>but</i>: <i>I like cats, <b>but</b> my husband likes dogs.</i></li>
<li><b>or</b> — выбор, а ещё в отрицании вместо <i>and</i>: <i>I don’t eat meat <b>or</b> fish.</i> — Я не ем ни мясо, ни рыбу.</li>
<li><b>because</b> — причина, отвечает на <i>Why?</i>: <i>Why are you late? — <b>Because</b> the bus was late.</i></li>
<li><b>so</b> — результат: <i>The bus was late, <b>so</b> I was late.</i></li>
</ul>
<h5>Because или so?</h5>
<p>Это одна и та же связь, только в обратном порядке: <i>I stayed at home <b>because</b> I was ill.</i> = <i>I was ill, <b>so</b> I stayed at home.</i> После <i>because</i> идёт причина, после <i>so</i> — то, что из неё получилось.</p>
<p>Запятые проще, чем в русском: перед <i>so</i> обычно ставим, перед <i>but</i> — по желанию, перед <i>because</i> и перед <i>and</i> в коротких предложениях — нет.</p>
<div class="note"><p><b>Частая ошибка:</b> <s>Because I was tired, so I went to bed.</s> — два союза сразу, как в русском «так как…, поэтому…». Выберите один: <i>Because I was tired, I went to bed.</i> или <i>I was tired, so I went to bed.</i></p></div>`,
  ex: [['I like cats, but my husband likes dogs.', 'Я люблю кошек, а муж — собак.'], ['It was cold, so we stayed at home.', 'Было холодно, поэтому мы остались дома.'], ['I learn English because I want to travel.', 'Я учу английский, потому что хочу путешествовать.'], ['Would you like tea or coffee?', 'Вы будете чай или кофе?'], ['I don’t eat meat or fish.', 'Я не ем ни мяса, ни рыбы.']],
  q: [
   { p: 'Do you want pasta ___ pizza?', o: ['and', 'or', 'but'], a: 1, w: 'Выбор — <i>or</i>.' },
   { p: 'She is small ___ very strong.', o: ['but', 'so', 'because'], a: 0, w: 'Противопоставление — <i>but</i>.' },
   { p: 'I was hungry, ___ I made a sandwich.', o: ['because', 'so', 'or'], a: 1, w: 'Результат — <i>so</i>.' },
   { p: 'I don’t drink tea ___ coffee.', o: ['and', 'or', 'but'], a: 1, w: 'В отрицании «ни… ни…» — <i>or</i>.' },
   { p: 'He is happy ___ it’s Friday. (потому что)', gap: ['because'], w: 'Причина — <i>because</i>.' }
  ]
 }
});
Object.assign(A1_LESSONS, {
 'a1-num': {
  rule: `<p><b>Числительные</b> бывают <b>количественные</b> — «сколько?» (<i>one, two, three</i>) и <b>порядковые</b> — «какой по счёту?» (<i>first, second, third</i>).</p>
<h5>Количественные</h5>
<ul>
<li>1–12 просто учим: <i>one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve</i></li>
<li>13–19 — окончание <b>-teen</b>: <i>thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen</i> (обратите внимание на <i>thir-, fif-, eigh-</i>)</li>
<li>десятки — <b>-ty</b>: <i>twenty, thirty, forty</i> (без <i>u</i>!), <i>fifty, sixty, seventy, eighty, ninety</i></li>
<li>составные — через дефис: <i>21 twenty-one, 45 forty-five, 99 ninety-nine</i></li>
<li>большие: <i>100 a / one hundred, 1,000 a thousand, 2,500 two thousand five hundred, 1,000,000 a million</i></li>
</ul>
<p>Между сотнями и десятками британцы говорят <b>and</b>: <i>105 — a hundred <b>and</b> five, 350 — three hundred <b>and</b> fifty</i>. После числа <i>hundred, thousand, million</i> — без -s: <i>five hundred</i> (не <s>five hundreds</s>). Тысячи отделяют запятой (<i>1,500</i>), а дроби — точкой: <i>2.5 — two point five</i>.</p>
<h5>Порядковые</h5>
<span class="formula">число + -th: four → fourth, six → sixth, ten → tenth</span>
<ul>
<li>исключения: <i>first (1st), second (2nd), third (3rd)</i>, и в составных тоже: <i>twenty-first, thirty-second</i></li>
<li>меняется написание: <i>five → fifth, eight → eighth, nine → ninth, twelve → twelfth</i></li>
<li>десятки: <i>y → ie</i> + <i>th</i>: <i>twenty → twentieth, thirty → thirtieth</i></li>
</ul>
<p>Перед порядковым обычно стоит <i>the</i>: <i>the first day, on the third floor</i>.</p>
<h5>Где что используем</h5>
<ul>
<li>количественные: возраст (<i>I’m 34</i>), цены, номера телефонов — по одной цифре, 0 читается <i>oh</i></li>
<li>порядковые: даты (<i>the fifth of May</i>), этажи, «в первый раз» — <i>for the first time</i></li>
<li>годы читаем парами: <i>1995 — nineteen ninety-five</i>, <i>2025 — twenty twenty-five</i></li>
</ul>
<div class="note"><p><b>13 или 30?</b> На слух их легко спутать. В <i>thir<b>teen</b></i> ударение в конце и долгое [i:], в <i><b>thir</b>ty</i> — в начале. Сомневаетесь — переспросите: <i>One-three or three-oh?</i></p></div>`,
  ex: [['I’m thirty-four.', 'Мне тридцать четыре.'], ['It costs two hundred roubles.', 'Это стоит двести рублей.'], ['We live on the third floor.', 'Мы живём на третьем этаже.'], ['There are twenty-one students in my group.', 'В моей группе двадцать один студент.'], ['It’s my first time in London.', 'Я впервые в Лондоне.']],
  q: [
   { p: '15 — ___', o: ['fiveteen', 'fifteen', 'fifty'], a: 1, w: '15 — <i>fifteen</i>, 50 — <i>fifty</i>.' },
   { p: 'It’s my ___ day at work. (1-й)', o: ['one', 'first', 'oneth'], a: 1, w: 'Порядковое «первый» — <i>first</i>.' },
   { p: 'The bike costs three ___ dollars.', o: ['hundred', 'hundreds', 'hundredth'], a: 0, w: 'После числа <i>hundred</i> без -s.' },
   { p: '40 — ___', o: ['fourty', 'forty', 'fourteen'], a: 1, w: 'В <i>forty</i> нет буквы <i>u</i>, хотя в <i>four</i> и <i>fourteen</i> она есть.' },
   { p: 'Our office is on the ___ floor. (2-й)', o: ['two', 'second', 'twoth'], a: 1, w: 'Этаж — порядковое: <i>second</i>.' },
   { p: 'December is the ___ month of the year. (12-й)', gap: ['twelfth'], w: '<i>twelve</i> → <i>twelfth</i>: <i>ve</i> меняется на <i>f</i>.' }
  ]
 },
 'a1-waswere': {
  rule: `<p><b>Was / were</b> — прошедшее время глагола <i>to be</i>: «был, была, было, были, находился». Как и в настоящем (<i>am / is / are</i>), этот глагол нельзя пропускать: «Вчера я был дома» — <i>I <b>was</b> at home yesterday.</i></p>
<h5>Когда используем</h5>
<ul>
<li>где кто-то был: <i>We were in Kazan last summer.</i></li>
<li>какой был, состояние: <i>The film was boring. I was tired.</i></li>
<li>кем был: <i>My grandfather was a pilot.</i></li>
<li>погода и время в прошлом: <i>It was cold yesterday.</i></li>
<li>рождение: <i>I <b>was born</b> in 1990.</i> — Я родился в 1990 году (не <s>I born</s>).</li>
</ul>
<h5>Формы</h5>
<span class="formula">I / he / she / it was · you / we / they were</span>
<div class="tbl"><table><tr><th>Кто</th><th>Утверждение</th><th>Отрицание</th><th>Вопрос</th></tr>
<tr><td>I</td><td><i>I was</i></td><td><i>I wasn’t</i></td><td><i>Was I…?</i></td></tr>
<tr><td>you</td><td><i>you were</i></td><td><i>you weren’t</i></td><td><i>Were you…?</i></td></tr>
<tr><td>he / she / it</td><td><i>she was</i></td><td><i>she wasn’t</i></td><td><i>Was she…?</i></td></tr>
<tr><td>we / they</td><td><i>we were</i></td><td><i>we weren’t</i></td><td><i>Were we…?</i></td></tr></table></div>
<p>Полные формы отрицания: <i>was not, were not</i>. <i>You</i> — всегда <i>were</i>, даже об одном человеке. С вопросительным словом: <i>Where <b>were</b> you yesterday? How <b>was</b> your holiday?</i></p>
<h5>Краткие ответы</h5>
<div class="tbl"><table><tr><th>Вопрос</th><th>Да</th><th>Нет</th></tr>
<tr><td><i>Was I…?</i></td><td><i>Yes, you were.</i></td><td><i>No, you weren’t.</i></td></tr>
<tr><td><i>Were you…?</i></td><td><i>Yes, I was.</i></td><td><i>No, I wasn’t.</i></td></tr>
<tr><td><i>Was he…?</i></td><td><i>Yes, he was.</i></td><td><i>No, he wasn’t.</i></td></tr>
<tr><td><i>Was she…?</i></td><td><i>Yes, she was.</i></td><td><i>No, she wasn’t.</i></td></tr>
<tr><td><i>Was it…?</i></td><td><i>Yes, it was.</i></td><td><i>No, it wasn’t.</i></td></tr>
<tr><td><i>Were we…?</i></td><td><i>Yes, we were.</i></td><td><i>No, we weren’t.</i></td></tr>
<tr><td><i>Were they…?</i></td><td><i>Yes, they were.</i></td><td><i>No, they weren’t.</i></td></tr></table></div>
<p>Так же в прошедшем ведёт себя <i>there is / are</i>: <i>There was a café here. Were there many people? — Yes, there were.</i></p>
<h5>Слова-подсказки</h5>
<p><i>yesterday, last night / week / year, two days ago, in 2020, when I was a child</i>. Обратите внимание: <i>last week</i> — без <i>the</i> и без предлога, а <i>ago</i> стоит после срока.</p>
<div class="note"><p><b>Не добавляйте did.</b> С <i>was / were</i> помощник не нужен, как и <i>do</i> с <i>am / is / are</i>: <i>Were you at home?</i> (не <s>Did you be at home?</s>), <i>I wasn’t tired</i> (не <s>I didn’t was</s>).</p></div>`,
  ex: [['I was at home yesterday.', 'Вчера я была дома.'], ['The film wasn’t very good.', 'Фильм был не очень.'], ['Were they at the party? — Yes, they were.', 'Они были на вечеринке? — Да.'], ['Where were you last night?', 'Где ты был вчера вечером?'], ['She was born in Moscow.', 'Она родилась в Москве.']],
  q: [
   { p: 'We ___ in Kazan last summer.', o: ['was', 'were', 'are'], a: 1, w: '<i>We</i> — <i>were</i>.' },
   { p: 'My grandfather ___ a pilot.', o: ['was', 'were', 'is was'], a: 0, w: 'Он — <i>was</i>.' },
   { p: '___ you at the meeting yesterday?', o: ['Was', 'Were', 'Did'], a: 1, w: 'С <i>you</i> — <i>were</i>, в вопросе глагол первым.' },
   { p: 'Was it a good film? — No, it ___.', o: ['wasn’t', 'weren’t', 'didn’t'], a: 0, w: 'Вопрос с <i>was</i> — в ответе <i>wasn’t</i>.' },
   { p: 'Were your parents at home? — Yes, they ___.', o: ['was', 'were', 'did'], a: 1, w: '<i>They</i> — <i>were</i>: <i>Yes, they were.</i>' },
   { p: 'It ___ cold yesterday. (не было)', gap: ['wasn’t', "wasn't", 'was not'], w: '<i>It</i> — <i>was</i>, отрицание <i>wasn’t</i>.' }
  ]
 }
});
A1_LESSONS['a1-wo'] = {
  rule: `<p>В русском слова можно переставлять: окончания подскажут, кто что делает. В английском окончаний почти нет, поэтому смысл держится на <b>порядке слов</b>. У каждого слова своё место.</p>
<h5>Утверждение</h5>
<span class="formula">кто (subject) + что делает (verb) + что (object) + где, когда (adverbial)</span>
<ul>
<li><b>Подлежащее и глагол есть всегда</b>, и подлежащее стоит первым: <i><b>The dog</b> sleeps.</i></li>
<li><b>Дополнение</b> (кого? что?) идёт сразу после глагола, между ними ничего не вставляем: <i>I like <b>tea</b> very much.</i> (не <s>I like very much tea</s>)</li>
<li><b>Место и время</b> — в конце, сначала место, потом время: <i>We play football <b>in the park on Sundays</b>.</i></li>
</ul>
<h5>Отрицание и вопрос в Present Simple</h5>
<span class="formula">кто + don’t / doesn’t + глагол + …  ·  Do / Does + кто + глагол + …?</span>
<p>В отрицании помощник встаёт перед глаголом, в вопросе — в самое начало. Остальные слова остаются на своих местах: <i>We <b>don’t</b> eat ice cream in winter. <b>Do</b> you eat ice cream in winter?</i></p>
<div class="note"><p><b>Don’t / doesn’t и do / does — помощники только для Present Simple.</b> В других временах помощник другой, а глаголам <i>to be</i> и <i>can</i> помощник не нужен: <i>She <b>isn’t</b> at home. <b>Can</b> you swim?</i> Но порядок мест в предложении тот же.</p></div>`,
  ex: [['We eat ice cream in summer.', 'Летом мы едим мороженое.'], ['Parents love their children.', 'Родители любят своих детей.'], ['The dog sleeps outside.', 'Собака спит на улице.'], ['I don’t drink coffee in the evening.', 'Я не пью кофе вечером.'], ['Does your sister work at the theatre?', 'Твоя сестра работает в театре?']],
  q: [
   { p: 'Какое предложение правильное?', o: ['My brother plays football on Sundays.', 'On Sundays plays my brother football.', 'My brother football plays on Sundays.'], a: 0, w: 'Кто → что делает → что → когда.' },
   { p: 'Какое предложение правильное?', o: ['I very much like music.', 'I like music very much.', 'I like very much music.'], a: 1, w: 'Глагол и дополнение не разлучаем: <i>like music</i>, а потом всё остальное.' },
   { p: 'Какое предложение правильное?', o: ['We have lunch at home at two o’clock.', 'We have lunch at two o’clock at home.', 'We at home have lunch at two o’clock.'], a: 0, w: 'В конце сначала место (<i>at home</i>), потом время.' },
   { p: 'Какой вопрос правильный?', o: ['You do like tea?', 'Like you tea?', 'Do you like tea?'], a: 2, w: 'В вопросе Present Simple <i>Do</i> стоит первым, дальше порядок обычный.' },
   { p: 'Какое отрицание правильное?', o: ['She doesn’t eat meat.', 'She eats not meat.', 'She not eats meat.'], a: 0, w: '<i>Doesn’t</i> встаёт перед глаголом, глагол без -s.' },
   { p: 'Tom ___ in a bank. (work)', gap: ['works'], w: 'Подлежащее, затем глагол: <i>Tom works</i>. С he / she / it — окончание -s.' }
  ]
};
LEVELS[0].topics.forEach(t => { if (A1_LESSONS[t.id]) Object.assign(t, A1_LESSONS[t.id]); });
