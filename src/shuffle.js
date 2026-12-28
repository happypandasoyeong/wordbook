// 카드 섞기: 뒤에서부터 한 장씩, 아무 자리의 카드와 바꾼다
export function shuffle(list) {
  const mixed = [...list]
  for (let i = mixed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[mixed[i], mixed[j]] = [mixed[j], mixed[i]]
  }
  return mixed
}
