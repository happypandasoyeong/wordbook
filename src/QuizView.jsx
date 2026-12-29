import Button from '@mui/material/Button'
import LinearProgress from '@mui/material/LinearProgress'
import { Star } from 'lucide-react'
import { useEffect, useEffectEvent, useState } from 'react'
import BigCard from './BigCard.jsx'
import CloseButton from './CloseButton.jsx'
import { Danbi } from './Danbi.jsx'
import { shuffle } from './shuffle.js'

const ROUND = 10 // 한 판에 나오는 단어 수
const EFFECT_TIME = 300 // 별과 흔들림 시간(300 = 0.3초). index.css 의 quiz-star, quiz-shake 와 같다
const COUNT_TIME = 400 // 마지막에 숫자가 다 올라가는 시간

// 별이 날아가는 곳: 옆으로, 위로, 도는 정도, 크기
const STARS = [
  [-130, -70, -40, 26],
  [-80, -130, 30, 34],
  [-25, -165, -20, 28],
  [35, -150, 25, 38],
  [90, -120, -30, 28],
  [135, -60, 40, 32],
]

// 움직임 줄이기를 켰는지
const isStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// 블록(컴포넌트): 0부터 차르륵 올라가는 숫자. 움직임 줄이기면 처음부터 마지막 숫자를 보여 준다
function CountUp({ to }) {
  const [now, setNow] = useState(() => (isStill() ? to : 0))
  useEffect(() => {
    if (now >= to) return
    const timer = setTimeout(() => setNow(now + 1), COUNT_TIME / to)
    return () => clearTimeout(timer)
  }, [now, to])
  return <span className="quiz-score" aria-hidden="true">{now}</span>
}

// 블록(컴포넌트): 카드 퀴즈. 카드를 뒤집어 뜻을 본 뒤 알아요, 몰라요를 고른다
// 스티커(props): title 퀴즈 이름, words 문제로 낼 단어들, onAnswer 는 고른 답을 App 에 알리는 함수
//               onHome 은 홈으로 가는 함수
function QuizView({ title, words, onAnswer, onHome }) {
  // 스위치(useState)
  const [deck, setDeck] = useState(() => shuffle(words).slice(0, ROUND)) // 이번 판의 단어들
  const [answers, setAnswers] = useState([]) // 고른 답. 예: ['know', 'again']
  const [isOpen, setIsOpen] = useState(false) // 뜻이 열렸는지
  const [effect, setEffect] = useState(null) // 지금 보여 주는 효과: 'know' 별, 'again' 흔들림
  const item = deck[answers.length]

  function start(nextDeck) {
    setDeck(nextDeck)
    setAnswers([])
    setIsOpen(false)
    window.scrollTo(0, 0)
  }

  function next(answer) {
    setAnswers([...answers, answer])
    setIsOpen(false)
    setEffect(null)
  }

  function choose(answer) {
    if (effect) return // 효과가 나오는 동안 두 번 눌리지 않게 한다
    onAnswer(item, answer)
    if (isStill()) next(answer)
    else setEffect(answer)
  }

  // 효과가 끝나면 다음 카드로 넘어간다
  const finishEffect = useEffectEvent(() => next(effect))
  useEffect(() => {
    if (!effect) return
    const timer = setTimeout(() => finishEffect(), EFFECT_TIME)
    return () => clearTimeout(timer)
  }, [effect])

  if (!item) {
    const again = deck.filter((_, i) => answers[i] === 'again')
    const knownCount = deck.length - again.length
    return (
      <div className="today quiz-end">
        <div className="today-cat"><Danbi pose={again.length === 0 ? 'cheer' : 'read'} /></div>
        <h2 role="status">
          <span className="sr-only">{deck.length}개 가운데 {knownCount}개를 알아요</span>
          <CountUp to={knownCount} />
          <small aria-hidden="true">{deck.length}개 가운데 아는 단어</small>
        </h2>
        {again.length > 0 ? (
          <section className="quiz-again">
            <h3>다시 볼 단어 {again.length}개</h3>
            <ul>
              {again.map(({ word, meaning }) => (
                <li key={word}><b lang="en" translate="no">{word}</b> <span>{meaning}</span></li>
              ))}
            </ul>
          </section>
        ) : (
          <p className="today-count">모두 알고 있어요!</p>
        )}
        <div className="today-actions">
          {again.length > 0 && <Button className="today-main" onClick={() => start(shuffle(again))}>이 단어만 다시 풀기</Button>}
          <Button variant={again.length > 0 ? 'outlined' : 'contained'} className={again.length > 0 ? 'chip' : 'today-main'} onClick={() => start(shuffle(words).slice(0, ROUND))}>
            새로 한 판 더
          </Button>
          <Button variant="outlined" className="chip" onClick={onHome}>홈으로</Button>
        </div>
      </div>
    )
  }

  // 답을 고른 순간 막대가 먼저 한 칸 찬다
  const doneCount = answers.length + (effect ? 1 : 0)

  return (
    <section className="focus quiz" aria-label="카드 퀴즈">
      <div className="quiz-top">
        <h2 id="quiz-title">{title}</h2>
        <span className="quiz-count">{doneCount} / {deck.length}</span>
        <CloseButton label="퀴즈 그만하기" className="quiz-close" onClick={onHome} />
        <LinearProgress value={(doneCount / deck.length) * 100} aria-labelledby="quiz-title" />
      </div>
      <div className="quiz-card" data-effect={effect}>
        <BigCard key={item.word} item={item} count={`${answers.length + 1}번째 단어`} isOpen={isOpen} onFlip={() => setIsOpen(!isOpen)} />
        {effect === 'know' && (
          <span className="quiz-stars" aria-hidden="true">
            {STARS.map(([x, y, turn, size]) => (
              <Star key={x} size={size} style={{ '--x': `${x}px`, '--y': `${y}px`, '--turn': `${turn}deg` }} />
            ))}
          </span>
        )}
      </div>
      {/* 먼저 떠올려 보도록, 뜻을 본 뒤에 알아요, 몰라요가 나온다 */}
      {isOpen ? (
        <div className="quiz-answers" role="group" aria-label={`${item.word}, 알고 있었나요?`}>
          <Button variant="outlined" data-answer="again" onClick={() => choose('again')}>몰라요</Button>
          <Button data-answer="know" onClick={() => choose('know')}>알아요</Button>
        </div>
      ) : (
        <Button className="review-open" onClick={() => setIsOpen(true)}>뜻 보기</Button>
      )}
    </section>
  )
}

export default QuizView
