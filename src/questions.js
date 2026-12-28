import { shuffle } from './shuffle.js'

const CHOICES = 4 // 4지선다

// 예문을 단어 앞, 단어, 단어 뒤로 자른다. 예문에 단어가 없으면 null
export function splitExample(item) {
  if (!item.example) return null
  const safeWord = item.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const found = item.example.match(new RegExp(`\\b${safeWord}\\b`, 'i'))
  if (!found) return null
  return {
    before: item.example.slice(0, found.index),
    word: found[0],
    after: item.example.slice(found.index + found[0].length),
  }
}

// 뜻풀이는 다르지만 문장에 넣으면 헷갈리는 짝. 서로 보기로 내지 않는다
const CONFUSING = [
  'request inquire', 'affect damage', 'impact benefit', 'attempt pursue', 'vacant available', 'rare extraordinary',
  'ensure confirm', 'illustrate emphasize', 'significant prominent', 'cause create', 'initial previous', 'immediately prompt',
  'complete suspend', 'portion majority', 'minor ordinary', 'calm stable', 'encourage assist', 'improve expand',
  'ignore avoid', 'hazard obstacle', 'hazard challenge', 'admire prefer', 'combine collect', 'launch promote',
].map((pair) => pair.split(' '))

// 뜻이 겹치는 단어인지. 겹치면 정답이 두 개가 될 수 있어서 보기로 쓰지 않는다
function isClose(a, b) {
  const meanings = a.meaning.split(',').map((text) => text.trim())
  return (
    b.meaning.split(',').some((text) => meanings.includes(text.trim())) ||
    [a.word, ...(a.similar ?? [])].some((word) => word === b.word || b.similar?.includes(word)) ||
    CONFUSING.some((pair) => pair.includes(a.word) && pair.includes(b.word))
  )
}

// 문제 하나: kind 가 'synonym' 이면 비슷한 단어, 'phrase' 면 비슷한 표현 고르기
// 비슷한 말이나 예문이 없으면(직접 추가한 단어) 뜻 고르기
export function makeQuestion(item, allWords, kind) {
  const field = item[kind] && splitExample(item) ? kind : 'meaning'
  const others = shuffle(allWords.filter((other) => other.word !== item.word && other[field] && !isClose(item, other)))
  // 품사가 같은 단어를 먼저 보기로 쓴다
  const samePart = others.filter((other) => other.part === item.part)
  const rest = others.filter((other) => other.part !== item.part)
  const wrongChoices = [...samePart, ...rest].slice(0, CHOICES - 1).map((other) => other[field])
  return { item, field, answer: item[field], choices: shuffle([item[field], ...wrongChoices]) }
}

export function makeQuestions(pool, allWords, count) {
  return shuffle(pool)
    .slice(0, count)
    .map((item, i) => makeQuestion(item, allWords, i % 2 === 0 ? 'synonym' : 'phrase')) // 두 가지를 번갈아 낸다
}
