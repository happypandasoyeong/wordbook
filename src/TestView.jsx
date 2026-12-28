import { useState } from 'react'
import { Button } from '@/components/ui/button'
import BigCat from './BigCat.jsx'
import { sceneForTest } from './catScenes.js'
import { makeQuestions, splitExample } from './questions.js'

const QUESTION_COUNT = 10

// 블록(컴포넌트): 문제 하나
function Question({ number, question, answer, isGraded, onAnswer }) {
  const { item, choices } = question
  const example = splitExample(item)
  const isRight = answer === item.word

  return (
    <fieldset className="test-question" id={`question-${number}`}>
      <legend>
        <span className="test-number">{number}.</span>{' '}
        {example ? (
          <span lang="en" translate="no">
            {example.before}
            {isGraded ? <b>{example.word}</b> : <span className="blank" role="img" aria-label="빈칸" />}
            {example.after}
          </span>
        ) : (
          <span>‘{item.meaning}’에 맞는 단어는?</span>
        )}
      </legend>
      {example && item.translation && <p className="translation">{item.translation}</p>}
      <div className="choices">
        {choices.map((word) => (
          <label key={word} className="choice" data-right={isGraded && word === item.word} data-wrong={isGraded && word === answer && !isRight}>
            <input type="radio" name={`question-${number}`} value={word} checked={answer === word} disabled={isGraded} onChange={() => onAnswer(word)} />
            <span lang="en" translate="no">{word}</span>
          </label>
        ))}
      </div>
      {isGraded && (
        <p className="verdict" data-right={isRight}>
          {isRight ? '맞았어요.' : answer ? '틀렸어요.' : '답을 고르지 않았어요.'}{' '}
          <b lang="en" translate="no">{item.word}</b>: {item.meaning}
        </p>
      )}
    </fieldset>
  )
}

// 블록(컴포넌트): 시험 화면
// 스티커(props): words 전체 단어, known 외운 단어, wrong 틀린 단어, firstScope 처음 고를 범위, onFinish 결과를 App 에 알리는 함수
function TestView({ words, known, wrong, firstScope, onFinish, onReview }) {
  // 스위치(useState)
  const [scope, setScope] = useState(firstScope) // 시험 범위
  const [questions, setQuestions] = useState([]) // 문제들. 비어 있으면 시작 전
  const [answers, setAnswers] = useState({}) // 내가 고른 답. 예: { 0: 'adapt' }
  const [isGraded, setIsGraded] = useState(false) // 채점했는지
  const [notice, setNotice] = useState('') // 빈 문제 안내

  const pools = {
    '전체 단어': words,
    '아직 못 외운 단어': words.filter((item) => !known.includes(item.word)),
    '틀린 단어': words.filter((item) => wrong[item.word]),
  }
  const pool = pools[scope]
  const rightCount = questions.filter((question, i) => answers[i] === question.item.word).length

  const scene = isGraded ? sceneForTest(rightCount, questions.length) : null

  function start() {
    setQuestions(makeQuestions(pool, words, QUESTION_COUNT))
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
    onFinish({
      right: questions.filter((question, i) => answers[i] === question.item.word).map((question) => question.item.word),
      wrong: questions.filter((question, i) => answers[i] !== question.item.word).map((question) => question.item.word),
    })
    window.scrollTo(0, 0)
  }

  if (questions.length === 0) {
    return (
      <section className="sheet">
        <h2>시험 범위</h2>
        <div className="chips" role="group" aria-label="시험 범위 고르기">
          {Object.entries(pools).map(([name, list]) => (
            <Button key={name} variant="outline" className="chip" aria-pressed={name === scope} onClick={() => setScope(name)}>
              {name} {list.length}개
            </Button>
          ))}
        </div>
        {pool.length > 0 ? (
          <>
            <p>이 가운데 {Math.min(pool.length, QUESTION_COUNT)}문제가 나와요. 보기는 {Math.min(words.length, 5)}개이고, 틀린 단어는 ‘정리’에 모아 둬요.</p>
            <Button className="h-12 px-6 text-lg" onClick={start}>시험 시작</Button>
          </>
        ) : (
          <p>이 범위에는 단어가 없어요. 다른 범위를 골라 주세요.</p>
        )}
      </section>
    )
  }

  return (
    <form className="sheet" onSubmit={grade}>
      {isGraded && (
        <div className="result" role="status">
          <div className="cat-inline"><BigCat pose={scene.pose} /></div>
          <div className="grid gap-4">
          <h2>{questions.length}문제 가운데 {rightCount}개 맞았어요</h2>
          <p className="cat-says">{scene.text}</p>
          <div className="chips">
            <Button type="button" className="h-11 px-4 text-base" onClick={start} disabled={pool.length === 0}>새 문제 풀기</Button>
            <Button type="button" variant="outline" className="chip" onClick={() => setQuestions([])}>범위 바꾸기</Button>
            <Button type="button" variant="outline" className="chip" onClick={onReview}>정리 보기</Button>
          </div>
          </div>
        </div>
      )}
      {questions.map((question, i) => (
        <Question
          key={question.item.word}
          number={i + 1}
          question={question}
          answer={answers[i]}
          isGraded={isGraded}
          onAnswer={(word) => {
            setAnswers({ ...answers, [i]: word })
            setNotice('')
          }}
        />
      ))}
      {!isGraded && (
        <div className="grid justify-items-start gap-3">
          {notice && <p role="alert" className="text-destructive">{notice}</p>}
          <Button type="submit" className="h-12 px-6 text-lg">채점하기</Button>
        </div>
      )}
    </form>
  )
}

export default TestView
