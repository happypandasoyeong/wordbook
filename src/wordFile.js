// 내 컴퓨터에서 개발 서버로 쓸 때만, 추가하거나 지운 단어를 words.json 에도 적는다 (받는 쪽: save-words.js)
// 인터넷에 올린 단어장에서는 아무 일도 하지 않는다. 들어온 사람의 단어는 그 사람의 브라우저에만 남는다
export function updateWordFile(change) {
  if (!import.meta.env.DEV) return
  fetch('/save-words', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(change),
  })
    .then((response) => {
      if (!response.ok) console.error('words.json 에 저장하지 못했어요. 브라우저에는 저장돼 있어요.')
    })
    .catch(() => console.error('개발 서버에 닿지 못해 words.json 에 저장하지 못했어요. 브라우저에는 저장돼 있어요.'))
}
