// 지피가 학습 상황에 맞춰 보여 줄 동작과 한마디
const KNOWN = [
  { pose: 'cheer', text: '하나 더 외웠네요.' },
  { pose: 'walk', text: '좋아요, 이 속도면 충분해요.' },
  { pose: 'cheer', text: '잘하고 있어요.' },
  { pose: 'cheer', text: '어제보다 한 단어 더 알게 됐어요.' },
]

const CALLED = [
  { pose: 'listen', text: '네, 듣고 있어요.' },
  { pose: 'read', text: '한 단어만 더 보고 갈까요?' },
  { pose: 'listen', text: '잠깐 쉬어도 괜찮아요.' },
  { pose: 'cheer', text: '커피 한 잔 하고 이어서 해요.' },
]

// '오늘 단어 시작!'을 눌렀을 때
export function sceneForToday({ isFinished, isTestTime, isStarted }) {
  if (isFinished) return { pose: 'listen', text: '준비된 DAY를 모두 끝내셨어요. 잠깐 쉬어도 돼요.' }
  if (isTestTime) return { pose: 'cheer', text: '이제 시험만 남았어요.' }
  if (isStarted) return { pose: 'walk', text: '다시 오셨네요. 이어서 해 볼까요?' }
  return { pose: 'read', text: '오늘의 단어를 같이 읽어 볼까요?' }
}

// 하루를 끝냈을 때
export const DAY_END = { pose: 'cheer', text: '오늘도 수고하셨어요. 푹 쉬세요.' }

export const sceneForCall = (count) => CALLED[count % CALLED.length]

// 단어를 외웠을 때: 전부 외움 > 그날 단어를 다 외움 > 보통
export function sceneForKnown({ count, day, isDayDone, isAllDone }) {
  if (isAllDone) return { pose: 'cheer', text: '전부 외우셨어요. 대단해요.' }
  if (isDayDone) return { pose: 'cheer', text: `DAY ${day} 끝. 이제 시험만 남았어요.` }
  return KNOWN[(count - 1) % KNOWN.length]
}

// 시험을 채점했을 때
export function sceneForTest(right, total) {
  if (right === total) return { pose: 'cheer', text: '만점이에요. 오늘은 푹 쉬세요.' }
  if (right / total >= 0.7) return { pose: 'cheer', text: '잘하셨어요.' }
  return { pose: 'read', text: '틀린 단어만 한 번 더 보면 돼요.' }
}
