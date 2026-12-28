import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Danbi } from './Danbi.jsx'
import { DAY_END } from './catScenes.js'
import { LEVELS, markOf, weekDaysOf, weekOf } from './plan.js'

const TOTAL_DAYS = LEVELS.flatMap((level) => level.days).length

// 블록(컴포넌트): 하루 공부를 끝내면 나오는 마무리 화면. 오늘 한 일, 이번 주, 내 기록을 보여 준다
// 스티커(props): day 오늘 끝낸 DAY, topic 그날의 주제, total 과 knownCount 는 그날 단어 수와 외운 수
//               tests 그날 본 시험들, done 끝낸 시험과 점수, isDone, isOpen 은 그 DAY 를 끝냈는지, 열렸는지 알려 주는 함수
//               doneDays 끝낸 DAY 수, allKnown 외운 단어 전체 수, wrongCount 틀린 단어 수
//               dueCount 오늘 남은 복습 수
//               nextDay 다음 DAY(없으면 null), onNextDay, onStudy, onReview, onDueReview 는 단추를 눌렀을 때 App 에 알리는 함수
function DayEndView({ day, topic, total, knownCount, tests, done, isDone, isOpen, doneDays, allKnown, wrongCount, nextDay, onNextDay, onStudy, onReview, dueCount, onDueReview }) {
  return (
    <div className="home-width day-end">
      <section className="day-end-top">
        <Danbi pose={DAY_END.pose} />
        <div>
          <p className="day-end-message">{DAY_END.text}</p>
          <h2>DAY {day} 끝! <span>{topic}</span></h2>
        </div>
      </section>

      <section>
        <h3>오늘 한 일</h3>
        <ul className="todo">
          <li data-done={knownCount === total}>
            <span className="todo-check">{knownCount === total && <Check aria-label="끝냄" />}</span>
            <span>단어 {total}개 외우기</span>
            <b>{knownCount} / {total}</b>
          </li>
          {tests.map((test) => (
            <li key={test.id} data-done={Boolean(done[test.id])}>
              <span className="todo-check">{done[test.id] && <Check aria-label="끝냄" />}</span>
              <span>{test.name}</span>
              {done[test.id] && <b>{done[test.id].right} / {done[test.id].total}</b>}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3>{weekOf(day)}주차</h3>
        <div className="home-week">
          {weekDaysOf(day).map((item) => (
            <button
              key={item}
              type="button"
              className="home-day"
              data-done={isDone(item)}
              data-today={item === day}
              disabled={!isOpen(item)}
              aria-label={`DAY ${item}${isDone(item) ? ', 끝냄' : isOpen(item) ? '' : ', 잠김'}`}
              onClick={() => onStudy(item)}
            >
              <b>{item}</b>
              {isDone(item) ? <Check aria-hidden="true" /> : <small>{markOf(item) && `${markOf(item)} 시험`}</small>}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3>내 기록</h3>
        <dl className="home-records">
          <div><dt>끝낸 DAY</dt><dd>{doneDays} / {TOTAL_DAYS}</dd></div>
          <div><dt>외운 단어</dt><dd>{allKnown}개</dd></div>
          <div><dt>틀린 단어</dt><dd>{wrongCount}개</dd></div>
        </dl>
        <div className="chips">
          {dueCount > 0 && <Button className="h-11 px-4 text-base" onClick={onDueReview}>복습 {dueCount}개</Button>}
          {wrongCount > 0 && <Button className="h-11 px-4 text-base" onClick={onReview}>오답 {wrongCount}개</Button>}
          {nextDay && <Button variant="outline" className="chip" onClick={onNextDay}>DAY {nextDay} 시작</Button>}
        </div>
      </section>
    </div>
  )
}

export default DayEndView
