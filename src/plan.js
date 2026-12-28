// 12주(3개월) 계획표: 하루 25개, 일주일에 5일, 4주마다 한 단계. 숫자를 바꾸면 계획이 바뀐다.
const DAYS_PER_WEEK = 5
const WEEKS_PER_LEVEL = 4
const DAYS_PER_LEVEL = DAYS_PER_WEEK * WEEKS_PER_LEVEL

const countFrom = (first, length) => Array.from({ length }, (_, i) => first + i)

export const LEVELS = ['1단계 기초', '2단계 핵심', '3단계 고득점'].map((name, i) => {
  const first = i * DAYS_PER_LEVEL + 1
  return { name, first, days: countFrom(first, DAYS_PER_LEVEL) }
})

export const levelOf = (day) => LEVELS.find((level) => level.days.includes(day))

export const weekOf = (day) => Math.ceil(day / DAYS_PER_WEEK)

// 단계 하나를 주로 나눈다. 예: [{ week: 1, days: [1, 2, 3, 4, 5] }, ...]
export const weeksOf = (level) =>
  countFrom(weekOf(level.first), WEEKS_PER_LEVEL).map((week) => ({ week, days: level.days.filter((day) => weekOf(day) === week) }))

// 그 DAY 가 들어 있는 한 주의 5일
export const weekDaysOf = (day) => countFrom((weekOf(day) - 1) * DAYS_PER_WEEK + 1, DAYS_PER_WEEK)

export const isFirstOfLevel = (day) => day === levelOf(day).first

const isLastOfLevel = (day) => day === levelOf(day).days.at(-1)
const isLastOfWeek = (day) => day % DAYS_PER_WEEK === 0

// 그날 봐야 하는 시험. from 부터 to 까지의 단어에서 count 문제를 낸다
export function testsOf(day) {
  const tests = [{ id: `daily-${day}`, name: `DAY ${day} 매일 시험`, from: day, to: day, count: 10 }]
  if (isLastOfLevel(day)) {
    // 단계의 마지막 날은 주간 시험 대신 단계 전체 시험을 본다
    const { name, first } = levelOf(day)
    tests.push({ id: `final-${day}`, name: `${name} 전체 시험`, from: first, to: day, count: 50 })
  } else if (isLastOfWeek(day)) {
    const from = day - DAYS_PER_WEEK + 1
    tests.push({ id: `weekly-${day}`, name: `${weekOf(day)}주차 시험 (DAY ${from}~${day})`, from, to: day, count: 20 })
  }
  return tests
}

// 날짜 단추에 붙일 짧은 이름
export function markOf(day) {
  if (isLastOfLevel(day)) return '전체'
  return isLastOfWeek(day) ? '주간' : ''
}
