import { level1 } from './words/level1.js'

// 단어를 더 넣으려면: src/words/level1.js 에 DAY 8 부터 이어 적으면 화면에 저절로 열린다.
// 2단계는 level2.js 를 만들어 아래 목록에 더하면 된다. (예: [level1, level2])
const TEXTS = [level1]

// 글로 적은 단어장을 목록(배열)으로 바꾼다
function readWords(text) {
  let day = 0
  let topic = ''
  const list = []
  for (const line of text.trim().split('\n')) {
    if (line.startsWith('# DAY ')) {
      const [number, ...name] = line.slice(6).split(' ')
      day = Number(number)
      topic = name.join(' ')
      continue
    }
    const [word, part, meaning, synonyms, example, translation, phrase, phraseMeaning] = line.split('|').map((cell) => cell.trim())
    const similar = synonyms.split(',').map((text) => text.trim())
    list.push({ word, part, meaning, similar, synonym: similar[0], phrase, phraseMeaning, example, translation, day, topic })
  }
  return list
}

// 단어 하나의 모양: { word, part 품사, meaning 뜻, similar 비슷한 단어들, synonym 그중 시험에 나오는 첫 번째,
// phrase 비슷한 표현, phraseMeaning 표현의 뜻, example 예문, translation 해석, day 몇 번째 날, topic 그날의 주제 }
export const words = TEXTS.flatMap(readWords)
