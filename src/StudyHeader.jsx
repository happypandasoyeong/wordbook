import { Button } from '@/components/ui/button'
import ReadingCat from './ReadingCat.jsx'
import { DAILY_GOAL } from './catScenes.js'

const GUIDES = {
  외우기: '답을 먼저 떠올린 다음, 필름을 눌러 확인하세요.',
  시험: '예문의 빈칸에 들어갈 단어를 고르세요.',
  정리: '틀린 단어와 녹음을 다시 살펴보세요.',
}

// 블록(컴포넌트): 맨 위 제목, 외운 단어 막대, 화면 고르는 버튼
// 스티커(props): total 전체 개수, knownCount 외운 개수, view 지금 화면, onChangeView 화면을 바꾸는 함수
//               todayCount 오늘 외운 개수, onCallCat 고양이를 눌렀을 때 알리는 함수
//               children 은 이 블록 안에 끼워 넣을 다른 블록들 (검색창, 버튼)
function StudyHeader({ total, knownCount, todayCount, view, onChangeView, onCallCat, children }) {
  const isDone = total > 0 && knownCount === total

  return (
    <header className="intro" data-done={isDone}>
      <div className="title">
        <div className="title-row">
          <h1>수능 단어장</h1>
          {view === '외우기' && (
            <button type="button" className="cat-button" aria-label="책 읽는 고양이 부르기" onClick={onCallCat}>
              <ReadingCat />
            </button>
          )}
        </div>
        <p>{isDone ? `${total}개를 모두 외웠어요. 정말 잘했어요!` : GUIDES[view]}</p>
      </div>
      <div className="progress">
        <div className="counts">
          <p id="progress-label">
            외운 단어 {knownCount} / {total}
          </p>
          <p>
            오늘 {todayCount} / {DAILY_GOAL}
          </p>
        </div>
        <div
          className="track"
          role="progressbar"
          aria-labelledby="progress-label"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={knownCount}
        >
          <div className="fill" style={{ transform: `scaleX(${total ? knownCount / total : 0})` }} />
        </div>
      </div>
      <nav className="chips views" aria-label="화면 고르기">
        {Object.keys(GUIDES).map((name) => (
          <Button key={name} variant="outline" className="chip" aria-pressed={name === view} onClick={() => onChangeView(name)}>
            {name}
          </Button>
        ))}
      </nav>
      {children}
    </header>
  )
}

export default StudyHeader
