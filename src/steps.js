// Steps inside every camp (agreed with the teacher 2026-12-18): topics go in textbook order, a few at a time.
// The first step is open; the next one opens when every topic of the step before is marked as passed.
// Topics of a closed step can still be read (search, peek), but not marked.
const STEPS = {
  a1: [['Кто я и что это', 'a1-be a1-pron a1-a a1-plural a1-this'], ['Моё и какое', 'a1-poss a1-have a1-adj a1-num'],
       ['Где что находится', 'a1-there a1-the a1-prep a1-imp'], ['Мой день', 'a1-ps a1-wo a1-qw a1-time a1-like a1-can'], ['Вспоминаем прошлое', 'a1-waswere a1-conj']],
  a2: [['Сейчас и обычно', 'a2-pc a2-pcvsps a2-stative a2-freq'], ['Что было', 'a2-past a2-pastc a2-subjq a2-preptime'],
       ['Вещи и количество', 'a2-count a2-zeroart a2-somebody a2-objpr'], ['Сравниваем и описываем', 'a2-comp a2-tooenough a2-intens a2-adv'],
       ['Планы и правила', 'a2-goingto a2-will a2-must a2-should'], ['Мой опыт', 'a2-ppintro a2-ppjust a2-questions']],
  b1: [['Опыт и прошлое', 'b1-ppps b1-ppc b1-pastperf b1-usedto'], ['Будущее и условия', 'b1-future b1-timecl b1-1cond b1-2cond'],
       ['Модальные глаголы', 'b1-modals b1-modposs b1-qtags'], ['Слова и формы', 'b1-quant b1-geoart b1-edings b1-sosuch b1-gerinf'],
       ['Сложные предложения', 'b1-rel b1-passive b1-reported']],
  b2: [['Времена глубже', 'b2-narr b2-ppsvsc b2-future b2-usedto'], ['Если бы и наверное', 'b2-3cond b2-wish b2-deduction b2-likely'],
       ['Пассив и пересказ', 'b2-passive b2-causative b2-reported b2-whether'], ['Строим предложение', 'b2-nondef b2-contrast b2-purpose b2-compadv'],
       ['Тонкости слов', 'b2-verbpat b2-articles b2-determ b2-phrasal']],
  c1: [['Воображаемое', 'c1-hypo c1-subj c1-condalt c1-futpast'], ['Формы глагола', 'c1-modals c1-perfinf c1-getpass c1-imppass'],
       ['Сжимаем текст', 'c1-participle c1-ellipsis c1-quant c1-compadj'], ['Расставляем акценты', 'c1-inversion c1-cleft c1-emphasis']],
  c2: [['Тонкие оттенки', 'c2-modnuance c2-distance c2-hedging'], ['Порядок слов', 'c2-fronting c2-pseudocleft'],
       ['Плотный текст', 'c2-nominal c2-nounphr c2-verbpatterns c2-deppreps'], ['Стиль', 'c2-discourse c2-register c2-idiomgram']],
};
// reorder each camp's topics by its steps; a topic missing from the list goes to the last step, so nothing is ever lost
LEVELS.forEach(l => {
  const plan = STEPS[l.id] || [['Темы', l.topics.map(t => t.id).join(' ')]], seen = new Set();
  l.steps = plan.map(([name, ids], k) => ({ k, name, topics: ids.split(' ').map(id => l.topics.find(t => t.id === id)).filter(t => t && !seen.has(t.id) && seen.add(t.id)) }));
  const rest = l.topics.filter(t => !seen.has(t.id));
  if (rest.length) { console.warn('steps: not placed', l.id, rest.map(t => t.id)); l.steps[l.steps.length - 1].topics.push(...rest); }
  l.steps.forEach(s => s.topics.forEach(t => { t.step = s.k; }));
  l.topics = l.steps.flatMap(s => s.topics);
});
