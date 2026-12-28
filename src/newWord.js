// 새 단어를 넣어도 되는지 확인한다. 문제가 있으면 안내 글과 고쳐야 할 칸을, 괜찮으면 null 을 돌려준다
export function findProblem(words, word, meaning) {
  if (!word || !meaning) return { text: '영어와 뜻을 모두 적어 주세요.', field: word ? 'meaning' : 'word' }
  const same = words.find((item) => item.word.toLowerCase() === word.toLowerCase())
  if (same) {
    return { text: `${word}: 이미 단어장에 있어요. (${same.day ? `DAY ${same.day}` : '내 단어'})`, field: 'word' }
  }
  return null
}
