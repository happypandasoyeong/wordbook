import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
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

  function nextQuestion() {
    const next = (index + 1) % pool.length
    setIndex(next)
    ask(pool[next])
  }

  return (
    <Dialog onOpenChange={(open) => {
      if (open) ask(item)
      else if (answered) setIndex((index + 1) % pool.length)
    }}>
      <DialogTrigger asChild>
        <button type="button" className="home-danbi" aria-label={item.word + ' 동의어 퀴즈 열기'}>
          <span className="danbi-prompt">
            <small>지피의 동의어 퀴즈</small>
            <strong>{item.word} <em>≈ ?</em></strong>
          </span>
          <Danbi />
        </button>
      </DialogTrigger>
      {question && (
        <DialogContent className="danbi-quiz">
          <div className="flex items-center gap-3">
            <Danbi pose={answered ? correct ? 'cheer' : 'read' : 'walk'} />
            <div>
              <DialogTitle>지피의 동의어 퀴즈</DialogTitle>
              <DialogDescription>밑줄 친 단어와 뜻이 가장 가까운 보기를 골라요.</DialogDescription>
            </div>
          </div>
          <p lang="en">{sentence.before}<u>{sentence.word}</u>{sentence.after}</p>
          <div className="danbi-options">
            {question.choices.map((choice, i) => (
              <button key={choice} disabled={answered} onClick={() => setSelected(choice)}
                data-result={answered && (choice === question.answer ? 'right' : choice === selected ? 'wrong' : undefined)}>
                <b>{'ABCD'[i]}</b> {choice}
              </button>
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
          {answered && pool.length > 1 && <button className="danbi-next" onClick={nextQuestion}>다음 문제</button>}
        </DialogContent>
      )}
    </Dialog>
  )
}
