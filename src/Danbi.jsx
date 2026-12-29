import Button from '@mui/material/Button'
import { useState } from 'react'
import Popup from './Popup.jsx'
import { makeQuestion, splitExample } from './questions.js'
import './danbi.css'

const expressions = {
  walk: '연필을 든 지피',
  read: '책을 읽는 지피',
  cheer: '기뻐서 뛰어오르는 지피',
  listen: '헤드폰을 쓴 지피',
}

export function Danbi({ pose = 'walk' }) {
  return <span className="danbi" data-pose={pose} role="img" aria-label={expressions[pose]} />
}

function Greetings({ remaining }) {
  const [index, setIndex] = useState(0)
  const greetings = [
    { pose: 'walk', text: '안녕! 난 지피야.' },
    { pose: 'read', text: remaining ? `${remaining}개 남았어!` : '오늘 목표 달성!' },
    { pose: 'listen', text: '발음도 들어 볼까?' },
    { pose: 'cheer', text: '오늘도 파이팅!' },
  ]
  const { pose, text } = greetings[index]

  return (
    <button
      type="button"
      className="home-danbi"
      aria-label="지피의 다음 한마디"
      onClick={() => setIndex((current) => (current + 1) % greetings.length)}
    >
      <span aria-live="polite">{text}</span>
      <Danbi pose={pose} />
    </button>
  )
}

export function HomeDanbi({ words, choicesFrom }) {
  const [index, setIndex] = useState(0)
  const [question, setQuestion] = useState(null)
  const [selected, setSelected] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  const pool = words.filter((item) => item.synonym && splitExample(item))
  const item = pool[index % pool.length]
  if (!item) return <Greetings remaining={words.length} />

  const sentence = splitExample(item)
  const answered = selected !== null
  const correct = answered && selected === question.answer

  function ask(next) {
    setSelected(null)
    setQuestion(makeQuestion(next, choicesFrom, 'synonym'))
  }

  function open() {
    ask(item)
    setIsOpen(true)
  }

  // 답을 고른 뒤에 닫으면 다음에는 새 문제가 나온다
  function close() {
    setIsOpen(false)
    if (answered) setIndex((index + 1) % pool.length)
  }

  function nextQuestion() {
    const next = (index + 1) % pool.length
    setIndex(next)
    ask(pool[next])
  }

  return (
    <>
        <button type="button" className="home-danbi" aria-label={item.word + ' 동의어 퀴즈 열기'} onClick={open}>
          <span className="danbi-prompt">
            <small>지피의 동의어 퀴즈</small>
            <strong>{item.word} <em>≈ ?</em></strong>
          </span>
          <Danbi />
        </button>
      {question && (
        <Popup
          isOpen={isOpen}
          onClose={close}
          className="danbi-quiz"
          title="지피의 동의어 퀴즈"
          description="밑줄 친 단어와 뜻이 가장 가까운 보기를 골라요."
          picture={<Danbi pose={answered ? correct ? 'cheer' : 'read' : 'walk'} />}
        >
          <p lang="en">{sentence.before}<u>{sentence.word}</u>{sentence.after}</p>
          <div className="danbi-options">
            {question.choices.map((choice, i) => (
              <Button key={choice} variant="outlined" disabled={answered} onClick={() => setSelected(choice)}
                data-result={answered && (choice === question.answer ? 'right' : choice === selected ? 'wrong' : undefined)}>
                <b>{'ABCD'[i]}</b> {choice}
              </Button>
            ))}
          </div>
          <div role="status">
            {answered && (
              <>
                <strong>{correct ? '정답이에요!' : '정답은 ' + question.answer + '예요.'}</strong>
                <p>{item.word} ≈ {question.answer} · {item.meaning}</p>
                <p>{item.translation}</p>
              </>
            )}
          </div>
          {answered && pool.length > 1 && <Button className="danbi-next" onClick={nextQuestion}>다음 문제</Button>}
        </Popup>
      )}
    </>
  )
}
