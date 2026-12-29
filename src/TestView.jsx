import { useState } from 'react'
import { CircleCheck } from 'lucide-react'
import Button from '@mui/material/Button'
import Radio from '@mui/material/Radio'
import { Danbi } from './Danbi.jsx'
import SimilarWords from './SimilarWords.jsx'
import { sceneForTest } from './catScenes.js'
import { makeQuestions, splitExample } from './questions.js'

const SHOWN_RECORDS = 10 // 시험 기록은 최근 10개만 보여 준다
const dateFormat = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'medium', timeStyle: 'short' })

// 블록(컴포넌트): 문제 하나
function Question({ number, question, answer, isGraded, onAnswer }) {
  const { item, field, choices } = question
  const example = splitExample(item)
  const isRight = answer === question.answer
  const isEnglish = field !== 'meaning'

  return (
    <fieldset className="test-question" id={`question-${number}`}>
      <legend>
        <span className="test-number">{number}.</span>{' '}
        {isEnglish ? (
          <span lang="en" translate="no">
            {example.before}<u>{example.word}</u>{example.after}
          </span>
        ) : (
          <span><u lang="en" translate="no">{item.word}</u>의 뜻은?</span>
        )}
      </legend>
      <div className="choices">
        {choices.map((choice) => (
          <label key={choice} className="choice" data-right={isGraded && choice === question.answer} data-wrong={isGraded && choice === answer && !isRight}>
            <Radio size="small" name={`question-${number}`} value={choice} checked={answer === choice} disabled={isGraded} onChange={() => onAnswer(choice)} />
            <span lang={isEnglish ? 'en' : undefined} translate="no">{choice}</span>
          </label>
        ))}
      </div>
      {/* 해석을 미리 보여 주면 답을 알 수 있어서 채점한 뒤에 보여 준다 */}
      {isGraded && (
        <>
          <p className="verdict" data-right={isRight}>
            {isRight ? '맞았어요.' : answer ? '틀렸어요.' : '답을 고르지 않았어요.'}{' '}
            <b lang="en" translate="no">{item.word}</b>: {item.meaning}
          </p>
          {isEnglish && <p className="translation">{item.translation}</p>}
          <SimilarWords item={item} />
        </>
      )}
    </fieldset>
  )
}

// 블록(컴포넌트): 시험 화면
// 스티커(props): day 지금 공부하는 날, dayTests 그날 봐야 하는 시험, practices 연습 시험, firstTest 고르지 않고 바로 시작할 시험
//               allWords 보기로 쓸 전체 단어, tests 지난 시험 기록, done 끝낸 시험과 점수
//               onFinish 결과를 App 에 알리는 함수, nextDay 다음에 열린 날(없으면 null), onNextDay, onDayEnd 하루 마무리 화면으로 가는 함수(이미 끝냈던 날이면 없음), onReview, onQuiz 카드 퀴즈로 가는 함수
function TestView({ day, dayTests, practices, firstTest, allWords, tests, done, onFinish, nextDay, onNextDay, onDayEnd, onReview, onQuiz }) {
  const ask = (exam) => makeQuestions(exam.words, allWords, exam.count)

  // 스위치(useState)
  const [test, setTest] = useState(firstTest) // 지금 보는 시험. 없으면 고르는 화면
  const [questions, setQuestions] = useState(() => (firstTest ? ask(firstTest) : [])) // 문제들
  const [answers, setAnswers] = useState({}) // 내가 고른 답. 예: { 0: 'obtain' }
  const [isGraded, setIsGraded] = useState(false) // 채점했는지
  const [notice, setNotice] = useState('') // 빈 문제 안내

  function start(exam) {
    setTest(exam)
    setQuestions(ask(exam))
    setAnswers({})
    setIsGraded(false)
    setNotice('')
    window.scrollTo(0, 0)
  }

  function grade(event) {
    event.preventDefault()
    const empty = questions.flatMap((_, i) => (answers[i] ? [] : [i + 1]))
    // 빈 문제가 있으면 처음 한 번은 알려 주고, 다시 누르면 그대로 채점한다
    if (empty.length > 0 && !notice) {
      setNotice(`${empty.join(', ')}번이 비어 있어요. 그대로 채점하려면 한 번 더 누르세요.`)
      return
    }
    setIsGraded(true)
    setNotice('')
    const isRight = (question, i) => answers[i] === question.answer
    const wrongOnes = questions.flatMap((question, i) => (isRight(question, i) ? [] : [[question.item.word, { choice: answers[i], answer: question.answer }]]))
    onFinish(test, {
      right: questions.filter(isRight).map((question) => question.item.word),
      wrong: wrongOnes.map(([word]) => word),
      notes: Object.fromEntries(wrongOnes), // 오답노트에 적을 내용
    })
    window.scrollTo(0, 0)
  }

  if (!test) {
    return (
      <div className="sheet">
        <section>
          <h2>DAY {day} 시험</h2>
          <p>모두 끝내면 다음 DAY가 열려요. 점수가 낮아도 괜찮아요. 틀린 단어는 ‘오답노트’에 모아 둬요.</p>
          {dayTests.length === 0 && <p>이 DAY에는 단어가 없어요.</p>}
          <ExamList exams={dayTests} done={done} onStart={start} />
        </section>
        <section>
          <h2>카드 퀴즈</h2>
          <p>카드를 뒤집어 뜻을 보고 ‘알아요’, ‘몰라요’를 골라요. 점수에는 들어가지 않아요.</p>
          <Button variant="outlined" className="chip" onClick={onQuiz}>카드 퀴즈 시작</Button>
        </section>
        <section>
          <h2>연습 시험</h2>
          {practices.length === 0 ? <p>아직 연습할 단어가 없어요.</p> : <ExamList exams={practices} done={done} onStart={start} />}
        </section>
        {tests.length > 0 && (
          <section>
            <h2>시험 기록</h2>
            <ul className="records">
              {tests.slice(0, SHOWN_RECORDS).map((record) => (
                <li key={record.date}>
                  <p><b>{record.name}</b><br />{dateFormat.format(record.date)}</p>
                  <p><b>{record.total}문제 가운데 {record.right}개 맞음</b></p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    )
  }

  const rightCount = questions.filter((question, i) => answers[i] === question.answer).length
  const scene = isGraded ? sceneForTest(rightCount, questions.length) : null
  const isDayTest = dayTests.some((exam) => exam.id === test.id)
  const leftTest = dayTests.find((exam) => !done[exam.id])

  return (
    <form className="sheet" onSubmit={grade}>
      {isGraded ? (
        <div className="result" role="status">
          <div className="cat-inline"><Danbi pose={scene.pose} /></div>
          <div className="grid min-w-0 flex-1 gap-4">
            <p>{test.name}</p>
            <h2>{questions.length}문제 가운데 {rightCount}개 맞았어요</h2>
            <p className="cat-says">{scene.text}</p>
            {isDayTest && !leftTest && (
              <p className="stamp"><CircleCheck aria-hidden="true" /> DAY {day} 완료!{!nextDay && ' 다음 DAY는 준비 중이에요.'}</p>
            )}
            <div className="chips">
              {isDayTest && leftTest && <Button type="button" onClick={() => start(leftTest)}>{leftTest.name} 시작</Button>}
              {isDayTest && !leftTest && onDayEnd && <Button type="button" onClick={onDayEnd}>오늘 공부 마무리</Button>}
              {isDayTest && !leftTest && nextDay && <Button type="button" variant={onDayEnd ? 'outlined' : 'contained'} onClick={onNextDay}>DAY {nextDay} 시작</Button>}
              <Button type="button" variant="outlined" className="chip" onClick={() => start(test)}>다시 풀기</Button>
              <Button type="button" variant="outlined" className="chip" onClick={() => setTest(null)}>다른 시험</Button>
              <Button type="button" variant="outlined" className="chip" onClick={onReview}>오답노트 보기</Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-2">
          <h2>{test.name}</h2>
          <p>밑줄 친 단어와 뜻이 가장 가까운 것을 고르세요.</p>
        </div>
      )}
      {questions.map((question, i) => (
        <Question
          key={question.item.word}
          number={i + 1}
          question={question}
          answer={answers[i]}
          isGraded={isGraded}
          onAnswer={(choice) => {
            setAnswers({ ...answers, [i]: choice })
            setNotice('')
          }}
        />
      ))}
      {!isGraded && (
        <div className="grid justify-items-start gap-3">
          {notice && <p role="alert" className="text-destructive">{notice}</p>}
          <Button type="submit">채점하기</Button>
        </div>
      )}
    </form>
  )
}

// 블록(컴포넌트): 시험 목록. 이름, 문제 수, 최고 점수, 시작 단추
function ExamList({ exams, done, onStart }) {
  return (
    <ul className="records">
      {exams.map((exam) => {
        const best = done[exam.id]
        return (
          <li key={exam.id}>
            <div>
              <p><b>{exam.name}</b></p>
              <p>
                단어 {exam.words.length}개에서 {Math.min(exam.words.length, exam.count)}문제
                {best && `, 끝냄. 최고 ${best.right} / ${best.total}`}
              </p>
            </div>
            <Button variant={best ? 'outlined' : 'contained'} aria-label={`${exam.name} ${best ? '다시 보기' : '시작'}`} onClick={() => onStart(exam)}>
              {best ? '다시 보기' : '시작'}
            </Button>
          </li>
        )
      })}
    </ul>
  )
}

export default TestView
