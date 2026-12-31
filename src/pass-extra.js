// Second round of «Перевал» questions: brings each camp to ~2 questions per topic (20–25 in total).
PASSES.a1.push(
  {k:'c',t:'a1-have',p:'She ___ got two brothers.',o:['has','have','is'],a:0,w:'he / she / it — <i>has got</i>.'},
  {k:'e',t:'a1-have',parts:['Do','you','have got','a car?'],a:2,fix:'have',w:'Либо <i>Do you have…?</i>, либо <i>Have you got…?</i> — смешивать нельзя.'},
  {k:'e',t:'a1-be',parts:['They','is','at home','now.'],a:1,fix:'are',w:'they — <i>are</i>.'},
  {k:'c',t:'a1-the',p:'___ sun is very hot today.',o:['The','A','An'],a:0,w:'Единственный в своём роде — <i>the</i>.'},
  {k:'c',t:'a1-plural',p:'Two ___ are playing in the park.',o:['men','mans','man'],a:0,w:'<i>man</i> → <i>men</i>, исключение.'},
  {k:'c',t:'a1-poss',p:'This is my sister. ___ name is Kate.',o:['Her','His','She'],a:0,w:'Её — <i>her</i>.'},
  {k:'c',t:'a1-can',p:'___ you play the guitar?',o:['Can','Do can','Are'],a:0,w:'Вопрос с <i>can</i>: Can + подлежащее + глагол.'},
  {k:'e',t:'a1-imp',parts:['Please,','don’t','to open','the window.'],a:2,fix:'open',w:'После <i>don’t</i> — глагол без <i>to</i>.'},
  {k:'t',t:'a1-this',ru:'Та машина — моя.',o:['That car is mine.','This car is mine.','Those car is mine.'],a:0,w:'Далеко и одна — <i>that</i>.'},
  {k:'c',t:'a1-qw',p:'___ old are you?',o:['How','What','Who'],a:0,w:'Возраст — <i>How old</i>.'},
  {k:'c',t:'a1-there',p:'___ there a bank near here?',o:['Is','Are','Does'],a:0,w:'Один банк — <i>Is there…?</i>'},
  {k:'c',t:'a1-prep',p:'The keys are ___ the table.',o:['on','in','at'],a:0,w:'На поверхности — <i>on</i>.'}
);
PASSES.a2.push(
  {k:'e',t:'a2-questions',parts:['Where','you','live','now?'],a:1,fix:'do you',w:'Специальный вопрос: вопросительное слово + помощник: <i>Where do you live?</i>'},
  {k:'c',t:'a2-pc',p:'What ___ you doing now?',o:['are','do','is'],a:0,w:'Present Continuous: <i>are you doing</i>.'},
  {k:'c',t:'a2-past',p:'___ you see the film yesterday?',o:['Did','Do','Were'],a:0,w:'Вопрос в Past Simple — <i>Did</i>.'},
  {k:'e',t:'a2-pastc',parts:['While','I','was cook,','the phone rang.'],a:2,fix:'was cooking',w:'Past Continuous: was + V-ing.'},
  {k:'c',t:'a2-goingto',p:'Look at the sky! It ___ snow.',o:['is going to','goes to','will to'],a:0,w:'Видим признаки — <i>going to</i>.'},
  {k:'t',t:'a2-will',ru:'Я помогу тебе с чемоданом.',o:['I’ll help you with your suitcase.','I help you with your suitcase tomorrow.','I’m help you with your suitcase.'],a:0,w:'Решение в момент речи — <i>will</i>.'},
  {k:'c',t:'a2-ppintro',p:'I have never ___ sushi.',o:['eaten','ate','eat'],a:0,w:'have + третья форма: <i>eaten</i>.'},
  {k:'c',t:'a2-comp',p:'This is ___ day of my life!',o:['the best','the goodest','the better'],a:0,w:'<i>good — better — the best</i>.'},
  {k:'e',t:'a2-count',parts:['There','are','much','people here.'],a:2,fix:'many',w:'<i>people</i> исчисляемое — <i>many</i>.'},
  {k:'c',t:'a2-freq',p:'I ___ go to the gym on Mondays.',o:['usually','am usually','usual'],a:0,w:'Наречие частоты — перед смысловым глаголом.'},
  {k:'c',t:'a2-must',p:'It’s Sunday. You ___ go to school.',o:['don’t have to','mustn’t','have to'],a:0,w:'Не нужно — <i>don’t have to</i>.'},
  {k:'c',t:'a2-objpr',p:'I like Tom and Ann. I often visit ___.',o:['them','they','their'],a:0,w:'После глагола — <i>them</i>.'},
  {k:'c',t:'a2-preptime',p:'My birthday is ___ July.',o:['in','on','at'],a:0,w:'Месяцы — <i>in</i>.'}
);
PASSES.b1.push(
  {k:'c',t:'b1-ppps',p:'I ___ to Spain twice in my life.',o:['have been','went','was going'],a:0,w:'Опыт за жизнь — Present Perfect.'},
  {k:'e',t:'b1-ppc',parts:['I’ve','been knowing','her','for years.'],a:1,fix:'known',w:'<i>know</i> — глагол состояния, без -ing.'},
  {k:'c',t:'b1-future',p:'— This bag is heavy. — I ___ carry it for you.',o:['’ll','am going to','carry'],a:0,w:'Решение прямо сейчас — <i>will</i>.'},
  {k:'c',t:'b1-1cond',p:'If you heat water to 100°C, it ___.',o:['boils','will boil','boiled'],a:0,w:'Закон природы — zero conditional.'},
  {k:'c',t:'b1-2cond',p:'If I ___ more money, I would buy a house.',o:['had','have','would have'],a:0,w:'If + Past Simple.'},
  {k:'e',t:'b1-usedto',parts:['Did','you','used to','live here?'],a:2,fix:'use to',w:'После <i>did</i> — <i>use to</i> без -d.'},
  {k:'c',t:'b1-passive',p:'English ___ in many countries.',o:['is spoken','speaks','is speaking'],a:0,w:'Пассив: is + V3.'},
  {k:'t',t:'b1-rel',ru:'Это дом, где я родился.',o:['This is the house where I was born.','This is the house which I was born.','This is the house who I was born.'],a:0,w:'Место — <i>where</i>.'},
  {k:'c',t:'b1-modals',p:'You ___ see a doctor about that cough.',o:['should','mustn’t','don’t have to'],a:0,w:'Совет — <i>should</i>.'},
  {k:'e',t:'b1-gerinf',parts:['I','decided','going','to the party.'],a:2,fix:'to go',w:'<i>decide</i> + to V.'},
  {k:'c',t:'b1-reported',p:'He told me that he ___ the next day.',o:['would call','will call','calls'],a:0,w:'<i>will</i> → <i>would</i>.'},
  {k:'c',t:'b1-pastperf',p:'I couldn’t pay because I ___ my wallet at home.',o:['had left','have left','leave'],a:0,w:'Оставил раньше — Past Perfect.'}
);
PASSES.b2.push(
  {k:'e',t:'b2-3cond',parts:['If I','would have known,','I','would have come.'],a:1,fix:'had known',w:'В части с <i>if</i> — Past Perfect, без <i>would</i>.'},
  {k:'c',t:'b2-wish',p:'I wish you ___ interrupting me!',o:['would stop','stopped','had stopped'],a:0,w:'Раздражает чужое поведение — <i>would</i>.'},
  {k:'c',t:'b2-deduction',p:'The ground is wet. It ___ rained last night.',o:['must have','can’t have','should'],a:0,w:'Уверенный вывод о прошлом.'},
  {k:'e',t:'b2-passive',parts:['The bridge','is building','at the moment.'],a:1,fix:'is being built',w:'Пассив в процессе: is being + V3.'},
  {k:'c',t:'b2-reported',p:'She advised me ___ the contract carefully.',o:['to read','reading','read'],a:0,w:'<i>advise sb to do</i>.'},
  {k:'c',t:'b2-nondef',p:'Anna, ___ brother is a pilot, travels a lot.',o:['whose','who','that'],a:0,w:'«Чей» брат — <i>whose</i>.'},
  {k:'t',t:'b2-future',ru:'К утру я уже закончу отчёт.',o:['I’ll have finished the report by the morning.','I’ll be finishing the report till the morning.','I finish the report by the morning.'],a:0,w:'К моменту — Future Perfect.'},
  {k:'c',t:'b2-narr',p:'When we got to the cinema, the film ___.',o:['had already started','already started','has already started'],a:0,w:'Случилось раньше — Past Perfect.'},
  {k:'c',t:'b2-usedto',p:'Living in a big city was hard at first, but I ___ it.',o:['got used to','used to','was use to'],a:0,w:'Процесс привыкания — <i>get used to</i>.'},
  {k:'c',t:'b2-articles',p:'The kids are at ___ school until three.',o:['—','the','a'],a:0,w:'Учатся, то есть по назначению — без артикля.'},
  {k:'e',t:'b2-contrast',parts:['Despite of','the rain,','we','went out.'],a:0,fix:'Despite',w:'<i>despite</i> без <i>of</i>.'},
  {k:'c',t:'b2-causative',p:'My parents didn’t let me ___ out late.',o:['stay','to stay','staying'],a:0,w:'<i>let</i> + V без <i>to</i>.'}
);
PASSES.c1.push(
  {k:'c',t:'c1-inversion',p:'Hardly ___ home when it started to rain.',o:['had I got','I had got','did I got'],a:0,w:'После <i>Hardly</i> — инверсия с Past Perfect.'},
  {k:'c',t:'c1-cleft',p:'It was in 2010 ___ we first met.',o:['that','when that','which'],a:0,w:'<i>It was … that …</i>'},
  {k:'c',t:'c1-imppass',p:'The thief is believed ___ the country.',o:['to have left','to leave','leaving'],a:0,w:'Действие в прошлом — <i>to have</i> + V3.'},
  {k:'e',t:'c1-participle',parts:['Writing','in 1850,','the novel','is still popular.'],a:0,fix:'Written',w:'Роман написали — пассивное причастие <i>Written</i>.'},
  {k:'c',t:'c1-modals',p:'I ___ rather stay at home tonight.',o:['would','had','should'],a:0,w:'<i>would rather</i> — предпочитать.'},
  {k:'t',t:'c1-ellipsis',ru:'— Пойдёт дождь? — Надеюсь, что нет.',o:['— Will it rain? — I hope not.','— Will it rain? — I don’t hope.','— Will it rain? — I hope no.'],a:0,w:'<i>I hope not</i> — замена целого предложения.'},
  {k:'c',t:'c1-emphasis',p:'___ you do, don’t tell her.',o:['Whatever','However','Whichever'],a:0,w:'«Что бы ты ни делал» — <i>Whatever</i>.'},
  {k:'c',t:'c1-subj',p:'It is essential that every student ___ the form.',o:['complete','completes','completed'],a:0,w:'Сослагательное: глагол без -s.'}
);
PASSES.c2.push(
  {k:'c',t:'c2-fronting',p:'Such ___ the noise that nobody could sleep.',o:['was','were','did'],a:0,w:'<i>Such was…</i> — инверсия для эмфазы.'},
  {k:'c',t:'c2-nominal',p:'Номинализация для «They failed to act quickly»:',o:['their failure to act quickly','their failing acting quickly','they failure to act quickly'],a:0,w:'Глагол <i>fail</i> → существительное <i>failure</i>.'},
  {k:'c',t:'c2-hedging',p:'Какое предложение звучит осторожнее всего?',o:['The results suggest that this may be the case.','The results prove this is the case.','This is obviously the case.'],a:0,w:'<i>suggest, may</i> — смягчают утверждение.'},
  {k:'e',t:'c2-hedging',parts:['It','would seem','as','the plan failed.'],a:2,fix:'that',w:'<i>It would seem that…</i>'},
  {k:'c',t:'c2-discourse',p:'He is talented. ___, he lacks discipline.',o:['That said','By and large','Thereby'],a:0,w:'Уступка-противопоставление — <i>That said</i>.'},
  {k:'c',t:'c2-register',p:'Какой вариант разговорный?',o:['Gonna grab a bite?','Would you care to join us for lunch?','We would be delighted if you joined us.'],a:0,w:'<i>gonna, grab a bite</i> — неформально.'},
  {k:'c',t:'c2-verbpatterns',p:'She resented ___ to wait so long.',o:['being made','to be made','be made'],a:0,w:'<i>resent</i> + -ing.'},
  {k:'t',t:'c2-verbpatterns',ru:'Он отрицал, что видел её.',o:['He denied having seen her.','He denied to have seen her.','He denied that seeing her.'],a:0,w:'<i>deny</i> + -ing (having + V3).'}
);

// Перевал A1: one task for each topic added when the map grew to ~100 topics.
PASSES.a1.push(
  {k:'c',t:'a1-pron',p:'Where is my phone? — ___ is on the table.',o:['It','He','She'],a:0,w:'Предмет — <i>it</i>.'},
  {k:'e',t:'a1-ps',parts:['Does','your sister','works','in a bank?'],a:2,fix:'work',w:'После <i>does</i> глагол без -s.'},
  {k:'t',t:'a1-wo',ru:'Летом мы едим мороженое.',o:['We eat ice cream in summer.','In summer eat we ice cream.','We eat in summer ice cream.'],a:0,w:'Порядок: кто → что делает → что → когда.'},
  {k:'t',t:'a1-adj',ru:'У них большой дом.',o:['They have got a big house.','They have got a house big.','They have got a bigs house.'],a:0,w:'Прилагательное — перед существительным и не меняется.'},
  {k:'c',t:'a1-time',p:'We have English ___ Tuesday.',o:['on','in','at'],a:0,w:'Дни недели — <i>on</i>.'},
  {k:'c',t:'a1-like',p:'I ___ a cup of tea, please.',o:['’d like','like','liking'],a:0,w:'Вежливая просьба — <i>I’d like</i>.'},
  {k:'c',t:'a1-conj',p:'It was late, ___ we went home.',o:['so','because','or'],a:0,w:'Результат — <i>so</i>.'}
);
PASSES.a1.push(
  {k:'c',t:'a1-num',p:'My sister is ___ years old. (13)',o:['thirteen','thirty','threeteen'],a:0,w:'13 — <i>thirteen</i>, 30 — <i>thirty</i>.'},
  {k:'e',t:'a1-waswere',parts:['They','was','at the cinema','yesterday.'],a:1,fix:'were',w:'<i>They</i> — <i>were</i>.'}
);
