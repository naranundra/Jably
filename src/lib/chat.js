const MAJOR_WORDS = [
  ['бизнес', 'менежмент', 'эдийн засаг', '경영', '경제'],
  ['компьютер', 'програм', '컴퓨터'],
  ['инженер', 'барилга', 'механик', '공학'],
  ['хэл', 'соёл', '한국어', '문화'],
  ['дизайн', 'урлаг', '디자인', '예술'],
]

export function replyKey(text) {
  const q = text.toLowerCase()
  const has = (words) => words.some((w) => q.includes(w))
  if (has(['тэтгэлэг', 'gks', '장학'])) return 'sch'
  if (has(['бэлд', 'бэлт', 'topik', '준비'])) return 'prep'
  // "it" must be a whole word, and 컴퓨터공학 must count as IT rather than engineering
  if (/(^|[^a-z])it([^a-z]|$)/.test(q) || has(MAJOR_WORDS[1])) return 'm1'
  const i = MAJOR_WORDS.findIndex(has)
  return i >= 0 ? 'm' + i : 'fallback'
}
