import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import IconButton from '@mui/material/IconButton'
import LinearProgress from '@mui/material/LinearProgress'
import { useState } from 'react'
import { ArrowRight, BookOpen, Check, ChevronRight, ClipboardCheck, Headphones, Info, LockKeyhole, NotebookPen, Play, RotateCcw, WalletCards } from 'lucide-react'
import { MENUS } from './menus.js'
import { levelOf, weekDaysOf, weekOf } from './plan.js'
import { canSpeak } from './speech.js'
import { HomeDanbi } from './Danbi.jsx'
import ModeSwitch from './ModeSwitch.jsx'
import Popup from './Popup.jsx'
import './home.css'

const dayLabel = (day) => `DAY ${String(day).padStart(2, '0')}`

export function HomeHeader({ isPhone, menu, allKnown, allWords, onChangeView, about }) {
  const [isAboutOpen, setIsAboutOpen] = useState(false) // 스위치(useState): 안내 창이 열렸는지

  return (
    <header className="home-header">
      <div className="home-width">
        <h1><BookOpen aria-hidden="true" />지텔프 단어장</h1>
        {!isPhone && (
          <nav aria-label="화면 고르기">
            {MENUS.map(({ name, Icon }) => (
              <Button key={name} variant="text" aria-current={name === '홈' ? 'page' : undefined} onClick={() => onChangeView(name)}>
                <Icon aria-hidden="true" />{name}
              </Button>
            ))}
          </nav>
        )}
        <div className="home-count">
          <BookOpen aria-hidden="true" />
          <span>외운 단어</span>
          <strong>{allKnown}</strong> / {allWords}
        </div>
        <IconButton className="home-info" aria-label="단어장 안내" onClick={() => setIsAboutOpen(true)}>
          <Info size={19} aria-hidden="true" />
        </IconButton>
        <Popup isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} title="지텔프 단어장 안내" description={about} />
        {!isPhone && <ModeSwitch />}
        {isPhone && menu}
      </div>
    </header>
  )
}

function HomeView({
  day, topic, total, knownCount, wrongCount, quizWords, choicesFrom,
  isOpen, isDone, topicOf, isTestTime,
  onStart, onStudy, onChangeView, onListen, onQuiz,
  dueCount, nextReviews, onDueReview,
}) {
  const week = weekDaysOf(day)
  const shortcuts = [
    { title: '단어 듣기', note: '발음 들으며 외우기', Icon: Headphones, action: onListen, color: 'mint' },
    { title: '카드 퀴즈', note: '10개만 빠르게', Icon: WalletCards, action: () => onQuiz(day), color: 'pink' },
    { title: '매일 시험', note: `DAY ${day} 실력 확인`, Icon: ClipboardCheck, action: () => onStudy(day, '시험'), color: 'blue' },
    { title: '오답노트', note: `틀린 단어 ${wrongCount}개`, Icon: NotebookPen, action: () => onChangeView('오답노트'), color: 'gold' },
  ]
  if (!canSpeak) {
    shortcuts[0] = { title: '단어 외우기', note: '오늘의 단어 보기', Icon: BookOpen, action: () => onStudy(day), color: 'mint' }
  }

  return (
    <div className="home-width home-content">
      <section className="home-lesson">
        <div className="home-copy">
          <p className="home-level"><b>{dayLabel(day)}</b><span>{levelOf(day).name} · {weekOf(day)}주차</span></p>
          <h2>{topic}</h2>
          <div className="home-progress">
            <span id="today-known">오늘 외운 단어</span>
            <span><b>{knownCount}</b> / {total}</span>
            <LinearProgress aria-labelledby="today-known" value={total ? (knownCount / total) * 100 : 0} />
          </div>
          <Button onClick={onStart}>
            {isDone(day) ? '다시 학습하기' : knownCount || isTestTime ? '이어서 학습하기' : '오늘 학습 시작하기'}
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
        <HomeDanbi words={quizWords} choicesFrom={choicesFrom} />
      </section>

      <section>
        <div className="home-section-title">
          <h2>빠른 학습</h2>
          {dueCount > 0 ? (
            <Button className="home-review" onClick={onDueReview}>
              <RotateCcw size={16} aria-hidden="true" />
              오늘 복습 {dueCount}개
              <ChevronRight size={16} aria-hidden="true" />
            </Button>
          ) : nextReviews && (
            <span>다음 복습 · {nextReviews.when} {nextReviews.count}개</span>
          )}
        </div>
        <div className="home-shortcuts">
          {shortcuts.map(({ title, note, Icon, color, action }) => (
            <Card component="button" type="button" key={title} onClick={action}>
              <span data-color={color}><Icon aria-hidden="true" /></span>
              <span><b>{title}</b><small>{note}</small></span>
              <ChevronRight aria-hidden="true" />
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="home-section-title">
          <h2>이번 주 학습</h2>
          <span>{week.filter(isDone).length} / {week.length}일 완료</span>
        </div>
        <div className="home-schedule">
          {week.map((number) => {
            const current = number === day
            const Status = isDone(number) ? Check : current ? Play : LockKeyhole
            return (
              <Card
                component="button"
                type="button"
                key={number}
                title={topicOf(number) || '준비 중'}
                aria-current={current ? 'step' : undefined}
                disabled={!isOpen(number)}
                onClick={() => onStudy(number)}
              >
                <b>{dayLabel(number)}</b>
                <Status aria-label={isDone(number) ? '완료' : current ? '오늘' : '잠김'} />
                <span>{topicOf(number) || '준비 중'}</span>
              </Card>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default HomeView
