// Extra topics: the map grows from 63 to ~100 topics so it works as a grammar reference.
// Each new topic is inserted right after a related one. Sources: British Council / EAQUALS Core Inventory,
// English Grammar Profile levels, Skyeng level overviews (e.g. so/such/too and -ed/-ing adjectives at B1).
const EXTRA_TOPICS = [
 // A1
 ['a1', 'a1-be', { id: 'a1-pron', t: 'Personal pronouns', d: 'I, you, he, she, it, we, they' }],
 ['a1', 'a1-plural', { id: 'a1-adj', t: 'Adjectives', d: 'Прилагательное перед существительным: a big house' }],
 ['a1', 'a1-prep', { id: 'a1-time', t: 'Time & dates', d: 'at 5 o’clock, on Monday, in May; порядковые числительные' }],
 ['a1', 'a1-ps', { id: 'a1-wo', t: 'Word order', d: 'Порядок слов: кто → что делает → что → где, когда' }],
 ['a1', 'a1-can', { id: 'a1-like', t: 'Like / love / hate + -ing; would like', d: 'Что нравится и чего хочется: I like reading, I’d like a tea' }],
 ['a1', 'a1-qw', { id: 'a1-conj', t: 'Linking words', d: 'and, but, or, because, so' }],
 ['a1', 'a1-plural', { id: 'a1-num', t: 'Numbers', d: 'Количественные и порядковые: one, twenty-one, a hundred; first, second' }],
 ['a1', 'a1-like', { id: 'a1-waswere', t: 'Was / were', d: 'Прошедшее время to be: I was at home, Were you tired?' }],
 // A2
 ['a2', 'a2-pc', { id: 'a2-pcvsps', t: 'Present Simple vs Continuous', d: 'Обычно или прямо сейчас: I work / I’m working' }],
 ['a2', 'a2-ppintro', { id: 'a2-ppjust', t: 'Present Perfect: just / already / yet', d: 'Свежие новости и результат' }],
 ['a2', 'a2-ppjust', { id: 'a2-questions', t: 'Questions: all types', d: 'Все типы вопросов: с чего начать вопрос' }],
 ['a2', 'a2-comp', { id: 'a2-tooenough', t: 'Too / enough', d: 'too expensive, not old enough' }],
 ['a2', 'a2-freq', { id: 'a2-adv', t: 'Adverbs of manner', d: 'quickly, carefully, well, hard' }],
 ['a2', 'a2-count', { id: 'a2-somebody', t: 'Something / anybody / nowhere', d: 'Сложные слова с some-, any-, no-, every-' }],
 ['a2', 'a2-pcvsps', { id: 'a2-stative', t: 'Stative verbs', d: 'know, like, want, belong — почти не бывают в Continuous' }],
 ['a2', 'a2-past', { id: 'a2-subjq', t: 'Subject & object questions', d: 'Who called you? / Who did you call?' }],
 ['a2', 'a2-must', { id: 'a2-should', t: 'Should / could', d: 'Совет и вежливое предложение: You should rest, We could go…' }],
 ['a2', 'a2-count', { id: 'a2-zeroart', t: 'Zero article', d: 'Когда артикль не нужен: I like music, at home, by bus, on Monday' }],
 ['a2', 'a2-tooenough', { id: 'a2-intens', t: 'Intensifiers', d: 'very, really, pretty, extremely, quite' }],
 // B1
 ['b1', 'b1-modals', { id: 'b1-modposs', t: 'Modals of possibility', d: 'may, might, could — может быть, возможно' }],
 ['b1', 'b1-future', { id: 'b1-timecl', t: 'Time clauses', d: 'when, as soon as, until + Present для будущего' }],
 ['b1', 'b1-gerinf', { id: 'b1-edings', t: '-ed / -ing adjectives', d: 'bored или boring, interested или interesting' }],
 ['b1', 'b1-edings', { id: 'b1-sosuch', t: 'So / such / too / enough', d: 'Усиление: so tired, such a good day' }],
 ['b1', 'b1-rel', { id: 'b1-quant', t: 'Quantifiers', d: 'a few / a little, few / little, both, either, neither' }],
 ['b1', 'b1-quant', { id: 'b1-geoart', t: 'Articles with place names', d: 'Артикли с географией: the Volga, the Alps, но Lake Baikal, Everest' }],
 ['b1', 'b1-reported', { id: 'b1-qtags', t: 'Question tags', d: 'It’s cold, isn’t it? You don’t smoke, do you?' }],
 // B2
 ['b2', 'b2-future', { id: 'b2-ppsvsc', t: 'Present Perfect Simple vs Continuous', d: 'I’ve read / I’ve been reading: результат или процесс' }],
 ['b2', 'b2-usedto', { id: 'b2-verbpat', t: 'Verb patterns with change of meaning', d: 'remember, stop, try, forget + -ing / to' }],
 ['b2', 'b2-articles', { id: 'b2-determ', t: 'Determiners', d: 'all, every, each, whole, none, no' }],
 ['b2', 'b2-contrast', { id: 'b2-compadv', t: 'Advanced comparisons', d: 'the more… the better, far / much / a bit bigger, as… as' }],
 ['b2', 'b2-causative', { id: 'b2-phrasal', t: 'Phrasal verbs: grammar', d: 'Разделяемые и неразделяемые: turn it off, look after her' }],
 ['b2', 'b2-deduction', { id: 'b2-likely', t: 'Probability: likely / certain / bound to', d: 'He is likely to win, It’s bound to rain, due to…' }],
 ['b2', 'b2-contrast', { id: 'b2-purpose', t: 'Clauses of purpose', d: 'so that, in order to, so as not to, in case' }],
 ['b2', 'b2-reported', { id: 'b2-whether', t: 'Whether … or not', d: 'Два варианта: whether you like it or not; whether vs if' }],
 // C1
 ['c1', 'c1-hypo', { id: 'c1-futpast', t: 'Future in the past', d: 'was going to, would, was about to' }],
 ['c1', 'c1-futpast', { id: 'c1-condalt', t: 'Conditionals without if', d: 'unless, provided that, otherwise, Were I to…, Should you…' }],
 ['c1', 'c1-imppass', { id: 'c1-getpass', t: 'Get-passive & passive infinitives', d: 'got fired, needs doing, to be done' }],
 ['c1', 'c1-participle', { id: 'c1-perfinf', t: 'Perfect & continuous infinitives', d: 'seems to have left, pretend to be working' }],
 ['c1', 'c1-emphasis', { id: 'c1-compadj', t: 'Compound adjectives', d: 'well-known, time-consuming, a two-hour flight' }],
 ['c1', 'c1-ellipsis', { id: 'c1-quant', t: 'Advanced quantifiers', d: 'the majority of, a great deal of, neither of, hardly any' }],
 // C2
 ['c2', 'c2-fronting', { id: 'c2-pseudocleft', t: 'Advanced cleft & pseudo-cleft', d: 'All I did was…, The thing is…, What happened was…' }],
 ['c2', 'c2-nominal', { id: 'c2-nounphr', t: 'Complex noun phrases', d: 'Длинные определения: a rapidly growing number of…' }],
 ['c2', 'c2-hedging', { id: 'c2-distance', t: 'Tense for distance & politeness', d: 'I was wondering if…, I was hoping you could…' }],
 ['c2', 'c2-discourse', { id: 'c2-modnuance', t: 'Modal nuances', d: 'will для привычек и догадок, shall, dare, need' }],
 ['c2', 'c2-register', { id: 'c2-deppreps', t: 'Dependent prepositions', d: 'Устойчивое управление: in charge of, with regard to, at odds with' }],
 ['c2', 'c2-verbpatterns', { id: 'c2-idiomgram', t: 'Grammar in fixed expressions', d: 'Застывшие формы: Be that as it may, Come what may, So be it' }]
];
EXTRA_TOPICS.forEach(([lv, after, topic]) => {
  const l = LEVELS.find(x => x.id === lv), i = l.topics.findIndex(t => t.id === after);
  l.topics.splice(i < 0 ? l.topics.length : i + 1, 0, topic);
});
