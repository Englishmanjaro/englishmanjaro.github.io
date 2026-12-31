// Topic search: type a topic in Russian or English, see which camp it lives in, open it.
// ALIASES: extra Russian names, common student spellings («презент симпл») and key words for each topic.
const ALIASES = {
  'a1-be': 'глагол быть to be ту би am is are настоящее время быть',
  'a1-pron': 'личные местоимения местоимение я ты он она оно мы они',
  'a1-wo': 'порядок слов в предложении подлежащее сказуемое дополнение обстоятельство word order subject verb object утверждение отрицание вопрос',
  'a1-ps': 'презент симпл настоящее простое время present simple do does глагол -s окончание s краткие ответы',
  'a1-have': 'хэв гот у меня есть have has обладание',
  'a1-there': 'зэр из зэр а там есть находится оборот there is',
  'a1-a': 'артикль артикли неопределенный артикль a an',
  'a1-the': 'артикль артикли определенный артикль the',
  'a1-plural': 'множественное число существительные исключения men children',
  'a1-num': 'числа числительные цифры количественные порядковые',
  'a1-adj': 'прилагательные прилагательное порядок прилагательных',
  'a1-poss': 'притяжательные местоимения мой твой притяжательный падеж апостроф s',
  'a1-can': 'кэн умею могу модальный глагол can умение',
  'a1-like': 'нравится люблю ненавижу хочу хотел бы would like ing',
  'a1-waswere': 'воз вёр прошедшее время быть был были was were',
  'a1-imp': 'повелительное наклонение просьба приказ инструкция императив',
  'a1-this': 'указательные местоимения этот тот эти те',
  'a1-prep': 'предлоги места где in on under next to',
  'a1-time': 'время даты часы дни недели месяцы предлоги времени который час',
  'a1-qw': 'вопросительные слова вопросы что где когда кто почему как',
  'a1-conj': 'союзы связки and but or because so',
  'a2-pc': 'презент континиус настоящее длительное продолженное время present continuous ing сейчас',
  'a2-pcvsps': 'презент симпл или континиус настоящее простое длительное разница сравнение',
  'a2-stative': 'глаголы состояния стативные не употребляются в continuous know want',
  'a2-past': 'паст симпл прошедшее простое время past simple did неправильные глаголы правильные ed вторая форма',
  'a2-subjq': 'вопросы к подлежащему вопрос к дополнению who what',
  'a2-pastc': 'паст континиус прошедшее длительное продолженное время was were ing',
  'a2-goingto': 'гоинг ту собираюсь планы намерения будущее going to',
  'a2-will': 'вил будущее время future simple прогнозы спонтанные решения обещания',
  'a2-ppintro': 'презент перфект настоящее совершенное время present perfect опыт ever never been gone',
  'a2-questions': 'вопросы типы вопросов общий специальный вопрос к подлежащему вспомогательные глаголы помощники auxiliary do does did will have questions who what',
  'a2-ppjust': 'презент перфект just already yet только что уже еще',
  'a2-comp': 'степени сравнения прилагательных сравнительная превосходная er est more most',
  'a2-tooenough': 'слишком достаточно too enough',
  'a2-intens': 'усилители очень very really quite pretty',
  'a2-count': 'исчисляемые неисчисляемые существительные some any much many a lot of',
  'a2-zeroart': 'артикль артикли нулевой артикль без артикля когда артикль не нужен',
  'a2-somebody': 'неопределенные местоимения something anything nothing somebody кто-то что-то',
  'a2-freq': 'наречия частотности always usually sometimes never как часто',
  'a2-adv': 'наречия образа действия ly quickly well hard',
  'a2-must': 'модальные глаголы must have to должен нужно обязанность',
  'a2-should': 'модальные глаголы should could совет следует стоит',
  'a2-objpr': 'объектные местоимения меня его её нас их me him her us them',
  'a2-preptime': 'предлоги времени in on at даты время',
  'b1-ppps': 'презент перфект или паст симпл разница настоящее совершенное прошедшее простое сравнение',
  'b1-ppc': 'презент перфект континиус настоящее совершенное длительное время have been ing',
  'b1-future': 'будущее время способы выразить будущее will going to present continuous',
  'b1-timecl': 'придаточные времени when as soon as until before after будущее после when',
  'b1-1cond': 'условные предложения первый тип нулевой тип conditionals if реальное условие кондишнл',
  'b1-2cond': 'условные предложения второй тип conditionals if нереальное условие would кондишнл',
  'b1-usedto': 'юзд ту привычки в прошлом раньше used to would',
  'b1-passive': 'пассив пассивный залог страдательный залог passive voice was made',
  'b1-rel': 'относительные придаточные определительные придаточные who which that whose where',
  'b1-quant': 'квантификаторы few little a few a little both either neither',
  'b1-modals': 'модальные глаголы совет обязанность should must have to mustn’t',
  'b1-modposs': 'модальные глаголы вероятность возможность may might could может быть',
  'b1-gerinf': 'герундий инфинитив ing to глаголы с ing или to',
  'b1-edings': 'прилагательные на ed и ing bored boring interested interesting',
  'b1-sosuch': 'so such too enough так такой усиление',
  'b1-reported': 'косвенная речь reported speech согласование времен said told',
  'b1-qtags': 'разделительные вопросы хвостики question tags isn’t it',
  'b1-pastperf': 'паст перфект прошедшее совершенное время предпрошедшее past perfect had done',
  'b2-3cond': 'условные предложения третий тип conditionals кондишнл would have нереальное прошлое',
  'b2-wish': 'сожаление желание i wish if only would rather it’s time сослагательное',
  'b2-deduction': 'модальные глаголы предположения выводы must can’t might have',
  'b2-likely': 'вероятность likely bound to certain скорее всего',
  'b2-passive': 'пассив пассивный залог страдательный все времена being been',
  'b2-reported': 'косвенная речь вопросы приказы просьбы reported speech asked told глаголы речи',
  'b2-whether': 'whether if ли или нет',
  'b2-nondef': 'неопределительные придаточные относительные с запятыми which who',
  'b2-future': 'фьючер континиус фьючер перфект будущее длительное будущее совершенное',
  'b2-ppsvsc': 'презент перфект или презент перфект континиус разница результат процесс',
  'b2-narr': 'повествовательные времена рассказ прошедшие времена narrative tenses',
  'b2-usedto': 'used to be used to get used to привыкнуть привык',
  'b2-verbpat': 'глаголы с ing и to меняют значение remember stop try forget',
  'b1-geoart': 'артикль артикли география географические названия страны реки моря горы острова озёра the с названиями',
  'b2-articles': 'артикль артикли сложные случаи учреждения hospital school названия театры гостиницы the с названиями',
  'b2-determ': 'детерминативы all every each whole none no',
  'b2-contrast': 'противопоставление уступка although despite in spite of however',
  'b2-purpose': 'цель придаточные цели so that in order to чтобы',
  'b2-compadv': 'сравнения продвинутые the more the better much far',
  'b2-causative': 'каузатив have something done get make let',
  'b2-phrasal': 'фразовые глаголы разделяемые неразделяемые phrasal verbs',
  'c1-inversion': 'инверсия обратный порядок слов never have i',
  'c1-cleft': 'расщепленные предложения it is who what i need is',
  'c1-imppass': 'безличный пассив it is said he is believed',
  'c1-getpass': 'get пассив пассивный инфинитив',
  'c1-participle': 'причастные обороты причастия participle',
  'c1-perfinf': 'перфектный инфинитив длительный инфинитив',
  'c1-modals': 'модальные глаголы продвинутые',
  'c1-hypo': 'гипотетические конструкции it’s time as if suppose',
  'c1-futpast': 'будущее в прошедшем was going to would',
  'c1-condalt': 'условные без if unless provided that were i to',
  'c1-ellipsis': 'эллипсис замена so do i neither',
  'c1-quant': 'квантификаторы продвинутые majority deal',
  'c1-emphasis': 'эмфаза усиление do does did',
  'c1-compadj': 'сложные прилагательные well-known',
  'c1-subj': 'сослагательное наклонение subjunctive',
  'c2-fronting': 'вынесение вперед инверсия',
  'c2-pseudocleft': 'псевдорасщепленные предложения',
  'c2-nominal': 'номинализация существительные вместо глаголов',
  'c2-nounphr': 'сложные именные группы',
  'c2-hedging': 'смягчение осторожные формулировки',
  'c2-distance': 'вежливость дистанция прошедшее для вежливости',
  'c2-discourse': 'дискурсивные маркеры связки',
  'c2-modnuance': 'модальные глаголы оттенки',
  'c2-register': 'регистр стиль формальный неформальный',
  'c2-deppreps': 'управление предлоги после слов зависимые предлоги',
  'c2-verbpatterns': 'сложные глагольные конструкции',
  'c2-idiomgram': 'устойчивые выражения застывшие формы'
};

(function () {
  const norm = s => s.toLowerCase().replace(/ё/g, 'е').replace(/[’'`]/g, '').replace(/<[^>]+>/g, ' ').replace(/[^a-zа-я0-9\- ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const index = LEVELS.flatMap(l => l.topics.map(t => ({
    t, l, title: norm(t.t), main: norm([t.t, t.d, ALIASES[t.id] || '', l.code].join(' ')),
    body: t.rule ? norm(t.rule) : ''
  })));
  const input = $('#topicSearch'), list = $('#searchResults');
  let hits = [], active = -1;

  function find(q) {
    const words = norm(q).split(' ').filter(Boolean);
    if (!words.length) return [];
    return index.map(x => {
      let score = 0;
      if (words.every(w => x.main.includes(w))) {
        score = 10;
        if (x.title.startsWith(words.join(' '))) score += 6;
        else if (x.title.includes(words.join(' '))) score += 4;
        else if (words.every(w => x.title.includes(w))) score += 2;
      } else if (words.join('').length >= 4 && words.every(w => x.body.includes(w))) score = 1;
      return { x, score };
    }).filter(r => r.score).sort((a, b) => b.score - a.score || a.x.l.i - b.x.l.i).slice(0, 8);
  }

  function show() {
    hits = find(input.value); active = -1;
    if (!input.value.trim()) { list.hidden = true; input.setAttribute('aria-expanded', 'false'); return; }
    list.innerHTML = hits.length ? hits.map(({ x, score }, i) => {
      const locked = levelState(x.l) === 'locked';
      const state = locked ? 'лагерь закрыт, правило можно прочитать' : isDone(x.t.id) ? '✓ пройдено' : '';
      return `<li role="option" id="sr-${i}"><button type="button" data-i="${i}" class="${locked ? 'is-locked' : ''}">
        <span class="sr-badge" style="background:${bandColor(x.l.band)}">${x.l.code}</span>
        <span class="sr-main"><span class="sr-t">${x.t.t}</span><span class="sr-d">${score === 1 ? 'упоминается в правиле · ' : ''}Лагерь ${x.l.code} · ${x.l.camp}${state ? ' · ' + state : ''}</span></span></button></li>`;
    }).join('') : '<li class="sr-empty">Ничего не нашлось. Попробуйте по-другому: «артикли», «Present Perfect», «пассив».</li>';
    list.hidden = false; input.setAttribute('aria-expanded', 'true');
    list.querySelectorAll('button').forEach(b => b.onclick = () => go(+b.dataset.i));
  }

  function go(i) {
    const h = hits[i]; if (!h) return;
    const { t, l } = h.x;
    input.value = ''; list.hidden = true; input.setAttribute('aria-expanded', 'false');
    // A topic from a closed camp opens on its own: the camp's other topics stay hidden.
    if (levelState(l) !== 'locked') select(l.id);
    openTopic(t.id);
  }

  function mark() {
    list.querySelectorAll('li').forEach((li, j) => li.classList.toggle('active', j === active));
    if (active >= 0) input.setAttribute('aria-activedescendant', 'sr-' + active); else input.removeAttribute('aria-activedescendant');
  }

  input.addEventListener('input', show);
  input.addEventListener('focus', () => { if (input.value.trim()) show(); });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' && hits.length) { active = (active + 1) % hits.length; mark(); e.preventDefault(); }
    else if (e.key === 'ArrowUp' && hits.length) { active = (active - 1 + hits.length) % hits.length; mark(); e.preventDefault(); }
    else if (e.key === 'Enter') { go(active >= 0 ? active : 0); e.preventDefault(); }
    else if (e.key === 'Escape') { input.value = ''; list.hidden = true; }
  });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) list.hidden = true; });
})();
