import { useEffect, useRef, useState } from 'react'
import { Lock, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LEVELS, levelOf, markOf, weeksOf } from './plan.js'

// 블록(컴포넌트): 단계와 DAY 를 고르는 달력
// 스티커(props): shelf 지금 고른 것(DAY 숫자 또는 '내 단어'), onShelf 고르면 App 에 알리는 함수
//               hasWords, isOpen, isDone 은 그 DAY 에 단어가 있는지, 열렸는지, 끝냈는지 알려 주는 함수
function DayPicker({ shelf, onShelf, myShelf, myCount, hasWords, isOpen, isDone }) {
  // 스위치(useState): 달력에 펼친 단계
  const [level, setLevel] = useState(typeof shelf === 'number' ? levelOf(shelf) : LEVELS[0])
  const row = useRef(null)

  // 고른 DAY 가 옆으로 밀려 안 보이면 보이는 곳까지 민다
  useEffect(() => {
    const chosen = row.current.querySelector('[aria-pressed="true"]')
    if (chosen) row.current.scrollLeft = chosen.offsetLeft - row.current.clientWidth / 2
  }, [shelf, level])

  function stateOf(day) {
    if (isDone(day)) return '끝냄'
    if (!hasWords(day)) return '준비 중'
    return isOpen(day) ? '' : '잠김'
  }

  function renderDay(day) {
    const mark = markOf(day)
    return (
      <button
        key={day}
        type="button"
        className="day"
        data-done={isDone(day)}
        aria-pressed={day === shelf}
        aria-label={[`DAY ${day}`, mark && `${mark} 시험`, stateOf(day)].filter(Boolean).join(', ')}
        disabled={!isOpen(day)}
        onClick={() => onShelf(day)}
      >
        <b>{day}</b>
        {/* 끝낸 날은 체크 표시, 잠긴 날은 자물쇠 */}
        {isDone(day) ? <Check aria-hidden="true" /> : mark ? <small>{mark}</small> : !isOpen(day) && <Lock aria-hidden="true" />}
      </button>
    )
  }

  return (
    <div className="plan">
      <div className="chips" role="group" aria-label="단계 고르기">
        {LEVELS.map((item) => {
          const isReady = item.days.some(hasWords)
          return (
            <Button key={item.name} variant="outline" className="chip" disabled={!isReady} aria-pressed={item === level} onClick={() => setLevel(item)}>
              {item.name}{isReady ? '' : ' (준비 중)'}
            </Button>
          )
        })}
        {myCount > 0 && (
          <Button variant="outline" className="chip" aria-pressed={shelf === myShelf} onClick={() => onShelf(myShelf)}>
            {myShelf} {myCount}
          </Button>
        )}
      </div>
      <div ref={row} className="days" role="group" aria-label="DAY 고르기">
        {weeksOf(level).map(({ week, days }) => (
          <div key={week} className="week">
            <p>{week}주차</p>
            {days.map(renderDay)}
          </div>
        ))}
      </div>
    </div>
  )
}

export default DayPicker
