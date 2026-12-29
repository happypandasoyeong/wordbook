import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import LinearProgress from '@mui/material/LinearProgress'
import { BookOpen } from 'lucide-react'
import { Danbi } from './Danbi.jsx'
import ModeSwitch from './ModeSwitch.jsx'
import { MENUS, isNow } from './menus.js'

// 블록(컴포넌트): 맨 위의 얇은 한 줄. 제목, 화면 고르는 버튼, 외운 단어 막대
// 스티커(props): total 전체 개수, knownCount 외운 개수, view 지금 화면, onChangeView 화면을 바꾸는 함수
//               shelfName, shelfTotal, shelfKnown 은 지금 보는 DAY 의 이름, 단어 수, 외운 수, onEncourage 응원 문구를 보여 주는 함수
//               children 은 이 블록 안에 끼워 넣을 다른 블록들 (검색창, 버튼). 외우기 화면에서만 한 줄 아래에 나온다
function StudyHeader({ total, knownCount, shelfName, shelfTotal, shelfKnown, view, onChangeView, onEncourage, children }) {
  const isDone = total > 0 && knownCount === total

  return (
    <header className="intro" data-done={isDone}>
      <div className="title-row">
        <h1><BookOpen aria-hidden="true" />지텔프 단어장</h1>
        {view === '외우기' && (
          <IconButton className="encourage-button" aria-label="지피의 응원 보기" onClick={onEncourage}>
            <Danbi pose="read" />
          </IconButton>
        )}
        <nav className="views" aria-label="화면 고르기">
          {MENUS.map(({ name, Icon }) => (
            <Button key={name} variant="text" aria-pressed={isNow(name, view)} onClick={() => onChangeView(name)}>
              <Icon aria-hidden="true" />{name}
            </Button>
          ))}
        </nav>
        <div className="progress">
          <div className="counts">
            <p id="progress-label">
              외운 단어 {knownCount} / {total}
            </p>
            {!['홈', '오늘', '복습', '카드 퀴즈'].includes(view) && (
              <p>
                {shelfName} {shelfKnown} / {shelfTotal}
              </p>
            )}
          </div>
          <LinearProgress aria-labelledby="progress-label" value={total ? (knownCount / total) * 100 : 0} />
        </div>
        <ModeSwitch />
      </div>
      {children}
    </header>
  )
}

export default StudyHeader
