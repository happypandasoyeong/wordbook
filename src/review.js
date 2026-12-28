// 복습 날짜 계산. 맞힐 때마다 다음 복습이 1일, 3일, 7일, 14일 뒤로 점점 멀어진다
// 간격을 바꾸고 싶으면 이 줄만 고치면 된다. 마지막까지 맞히면 그 단어는 복습을 졸업한다
const DAYS = [1, 3, 7, 14]
const OLD_WORDS_PER_DAY = 20 // 복습 기능이 생기기 전에 외운 단어를 하루에 몇 개씩 나눠 넣을지

// 카드 아래의 단추 세 개
export const ANSWERS = [
  { id: 'again', name: '몰라요' },
  { id: 'unsure', name: '헷갈려요' },
  { id: 'know', name: '알아요' },
]

const toText = (date) => date.toLocaleDateString('sv-SE') // 예: 2026-12-24

export const getToday = () => toText(new Date())

function addDays(day, count) {
  const date = new Date(`${day}T12:00`)
  date.setDate(date.getDate() + count)
  return toText(date)
}

// 두 날짜 사이가 며칠인지
const daysBetween = (from, to) => Math.round((new Date(`${to}T12:00`) - new Date(`${from}T12:00`)) / 86400000)

// 복습 기록 하나를 만든다. step 은 DAYS 의 몇 번째 칸인지, due 는 다음 복습 날 (졸업했으면 null)
const makeRecord = (step, today, answer) => ({
  step,
  due: step >= DAYS.length ? null : addDays(today, DAYS[Math.max(step, 0)]),
  answer,
})

export const isDue = (record, today) => Boolean(record?.due) && record.due <= today

// 답 하나를 받아서 새 복습 기록을 돌려준다. record 는 지금까지의 기록 (처음 보는 단어면 없음)
export function nextReview(record, answer, today) {
  // 몰라요: 오늘 한 번 더 보고, 처음 칸부터 다시
  if (answer === 'again') return { step: -1, due: today, answer }
  // 시험에서 틀림: 내일부터 다시
  if (answer === 'wrong') return makeRecord(0, today, 'again')
  // 헷갈려요: 한 칸 뒤로 가고, 내일 다시
  if (answer === 'unsure') return { step: Math.max((record?.step ?? 0) - 1, -1), due: addDays(today, 1), answer }
  // 알아요: 처음 보는 단어면 첫 칸, 복습 날이 됐으면 다음 칸
  if (!record) return makeRecord(0, today, answer)
  if (isDue(record, today)) return makeRecord(record.step + 1, today, answer)
  // 복습 날이 아직이면 날짜는 그대로 둔다. 같은 날 여러 번 눌러도 건너뛰지 않는다
  return { ...record, answer }
}

// 단추에 적을 말. 이 답을 누르면 언제 다시 나오는지
export function whenText(record, answer, today) {
  const { due } = nextReview(record, answer, today)
  if (!due) return '복습 졸업'
  const days = daysBetween(today, due)
  if (days <= 0) return '오늘 또'
  return days === 1 ? '내일' : `${days}일 뒤`
}

// 복습 기능이 생기기 전에 외웠거나 틀린 단어를 며칠에 나눠서 복습에 넣는다
export function planOldWords(words, today) {
  return Object.fromEntries(
    words.map((word, i) => [word, { step: 0, due: addDays(today, Math.floor(i / OLD_WORDS_PER_DAY)), answer: 'know' }]),
  )
}

// 홈에 보여 줄 다음 복습 날과 개수. 남은 복습이 없으면 null
export function nextReviewDay(records, today) {
  const later = records.filter((record) => record?.due > today).map((record) => record.due).sort()
  if (later.length === 0) return null
  const days = daysBetween(today, later[0])
  return { when: days === 1 ? '내일' : `${days}일 뒤`, count: later.filter((due) => due === later[0]).length }
}
