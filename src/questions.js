import { shuffle } from './shuffle.js'

const CHOICES = 5 // 수능처럼 5지선다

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

// 시험 문제 만들기: 단어를 뽑고, 품사가 같은 단어를 먼저 골라 틀린 보기로 섞는다
export function makeQuestions(pool, allWords, count) {
  return shuffle(pool)
    .slice(0, count)
    .map((item) => {
      const others = shuffle(allWords.filter((other) => other.word !== item.word && other.meaning !== item.meaning))
      const samePart = others.filter((other) => other.part === item.part)
      const rest = others.filter((other) => other.part !== item.part)
      const wrongChoices = [...samePart, ...rest].slice(0, CHOICES - 1)
      return { item, choices: shuffle([item, ...wrongChoices]).map((choice) => choice.word) }
    })
}
