// 고양이가 언제 어떤 자세로 무슨 말을 할지 적어 둔 대본. 말을 바꾸고 싶으면 여기만 고치면 됩니다.
export const DAILY_GOAL = 10 // 하루 목표 단어 수

const KNOWN = [
  { pose: '하이파이브', text: '찰싹! 하이파이브!' },
  { pose: '만세', text: '또 하나 외웠다, 만세!' },
  { pose: '하이파이브', text: '한 번 더, 찰싹!' },
  { pose: '만세', text: '너 진짜 멋지다!' },
]

const CALLED = [
  { pose: '인사', text: '깜짝이야! 나 불렀어?' },
  { pose: '응원', text: '합격 기운 보낸다, 얍!' },
  { pose: '벌러덩', text: '딱 5분만 뒹굴고 하자.' },
  { pose: '만세', text: '오늘도 와 줘서 신난다!' },
]

export const HELLO = { pose: '인사', text: '왔구나! 오늘도 같이 하자.' }

export const sceneForCall = (count) => CALLED[count % CALLED.length]

// 단어를 외웠을 때: 전부 외움 > 오늘 목표 달성 > 보통
export function sceneForKnown({ todayCount, isAllDone }) {
  if (isAllDone) return { pose: '만점', text: '전부 다 외웠어! 네가 해냈어!' }
  if (todayCount === DAILY_GOAL) return { pose: '벌러덩', text: `오늘 ${DAILY_GOAL}개 끝! 벌러덩 쉬자.` }
  return KNOWN[(todayCount - 1) % KNOWN.length]
}

// 시험을 채점했을 때
export function sceneForTest(right, total) {
  if (right === total) return { pose: '만점', text: '다 맞았어! 오늘은 네가 최고야!' }
  if (right / total >= 0.7) return { pose: '하이파이브', text: '잘했어! 찰싹!' }
  return { pose: '응원', text: '괜찮아, 틀린 건 나랑 다시 보자!' }
}
