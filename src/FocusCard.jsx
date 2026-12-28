import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Headphones, Pause, Trash2, Volume2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import AnswerButtons from './AnswerButtons.jsx'
import BigCard from './BigCard.jsx'
import PracticeDialog from './PracticeDialog.jsx'
import { canSpeak, hasKoreanVoice, speak } from './speech.js'
import { useListening } from './useListening.js'

// 블록(컴포넌트): 한 단어에 집중하는 큰 카드
// 스티커(props): title 지금 DAY 이름, words 넘겨 볼 단어들, place 지금 몇 번째인지(0부터), onMove 다른 단어로 넘기는 함수
//               known 외운 단어들, isReversed 뜻을 보고 맞히는 중인지, newWord 방금 추가한 단어, leaving 지워지는 중인 단어들
//               reviews 복습 기록, onAnswer 는 몰라요, 헷갈려요, 알아요 가운데 고른 답을 알리는 함수
//               onTest 는 마지막 단어 다음에 시험을 보러 가는 함수
//               isAutoPlay 가 true 면 열리자마자 읽기 시작한다 (홈의 '듣고 외우기')
//               children 은 제목 옆에 끼워 넣을 단추
function FocusCard({ title, words, place, onMove, known, isReversed, newWord, leaving, reviews, onAnswer, onDelete, onSaveRecording, onTest, isAutoPlay, children }) {
  const item = words[place]
  const [openWord, setOpenWord] = useState('') // 답을 열어 둔 단어. 넘기면 저절로 다시 덮인다
  const isFirst = place === 0
  const isLast = place === words.length - 1

  // 다 읽으면 다음 단어로, 마지막 단어 다음에는 처음으로 돌아간다
  const { isPlaying, setIsPlaying, line } = useListening(item, isReversed, isAutoPlay, () => onMove(isLast ? 0 : place + 1))
  const isOpen = isPlaying ? Boolean(line?.isAnswer) : openWord === item.word

  const isKnown = known.includes(item.word)
  const isLeaving = leaving.includes(item.word)

  // 키보드 화살표로도 넘긴다. 글자를 적는 중이거나 창이 열려 있으면 가만히 있는다
  const handleKey = useEffectEvent((event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest?.('input, select, textarea, [role="dialog"], .days')) return
    if (event.key === 'ArrowLeft' && !isFirst) onMove(place - 1)
    if (event.key === 'ArrowRight' && !isLast) onMove(place + 1)
  })
  useEffect(() => {
    const listen = (event) => handleKey(event)
    window.addEventListener('keydown', listen)
    return () => window.removeEventListener('keydown', listen)
  }, [])

  // 휴대폰에서는 카드를 옆으로 밀어서 넘긴다. 위아래로 민 것은 무시한다
  const touch = useRef(null)
  function handleTouchEnd(event) {
    if (!touch.current) return
    const x = event.changedTouches[0].clientX - touch.current.x
    const y = event.changedTouches[0].clientY - touch.current.y
    touch.current = null
    if (Math.abs(x) < 60 || Math.abs(x) < Math.abs(y) * 1.5) return
    if (x < 0 && !isLast) onMove(place + 1)
    if (x > 0 && !isFirst) onMove(place - 1)
  }

  // 알아요는 바로 다음 단어로. 몰라요와 헷갈려요는 답이 덮여 있으면 먼저 답을 보여 준다
  function answer(id) {
    onAnswer(item, id)
    if (id !== 'know' && !isOpen && !isPlaying) setOpenWord(item.word)
    else if (!isLast) onMove(place + 1)
  }

  const box = useRef(null)
  function toggleListening() {
    if (!isPlaying) box.current.scrollIntoView({ block: 'start' }) // 카드가 한눈에 보이게 한다
    setOpenWord('')
    setIsPlaying(!isPlaying)
  }

  return (
    <section ref={box} className="focus" aria-label="단어 카드">
      <div className="focus-bar focus-title">
        <h2>{title}</h2>
        {children}
      </div>

      {canSpeak && (
        <div className="focus-bar focus-listen">
          <Button className="h-12 px-5 text-base" onClick={toggleListening}>
            {isPlaying ? <Pause aria-hidden="true" /> : <Headphones aria-hidden="true" />} {isPlaying ? '듣기 멈추기' : '듣고 외우기'}
          </Button>
          <p data-idle={!isPlaying}>{line ? `${line.label} 읽는 중` : '영어 3번, 뜻, 비슷한 말을 읽고 다음 단어로 넘어가요.'}</p>
        </div>
      )}
      {isPlaying && !hasKoreanVoice() && <p role="alert" className="text-destructive">이 기기에 한국어 목소리가 없어서 뜻이 안 들릴 수 있어요. 크롬이나 엣지에서 열어 보세요.</p>}

      <BigCard
        key={`${isReversed}-${item.word}`}
        item={item}
        count={`${place + 1} / ${words.length}`}
        isOpen={isOpen}
        isReversed={isReversed}
        isPlaying={isPlaying}
        onFlip={() => setOpenWord(isOpen ? '' : item.word)}
        data-known={isKnown}
        data-new={item.word === newWord}
        data-leaving={isLeaving}
        inert={isLeaving}
        onTouchStart={(event) => {
          touch.current = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null
        }}
        onTouchEnd={handleTouchEnd}
      />

      <AnswerButtons word={item.word} record={reviews[item.word]} chosen={reviews[item.word]?.answer} onAnswer={answer} />

      <div className="focus-moves">
        <Button variant="outline" className="chip" disabled={isFirst} onClick={() => onMove(place - 1)}>
          <ChevronLeft aria-hidden="true" /> 이전
        </Button>
        {isLast && onTest ? (
          <Button className="chip test-button" onClick={onTest}>시험 보기</Button>
        ) : (
          <Button variant="outline" className="chip" disabled={isLast} onClick={() => onMove(place + 1)}>
            다음 <ChevronRight aria-hidden="true" />
          </Button>
        )}
      </div>

      {/* 듣는 중에는 소리가 겹치지 않게 감춘다 */}
      {!isPlaying && (
        <div className="chips focus-more">
          {canSpeak && (
            <Button variant="outline" className="chip" aria-label={`${item.word} 발음 듣기`} onClick={() => speak(item.word)}>
              <Volume2 aria-hidden="true" /> <span>한 번 듣기</span>
            </Button>
          )}
          <PracticeDialog item={item} onSave={onSaveRecording} />
          <Button variant="outline" className="chip" aria-label={`${item.word} 지우기`} onClick={() => onDelete(item.word)}>
            <Trash2 aria-hidden="true" /> <span>지우기</span>
          </Button>
        </div>
      )}
    </section>
  )
}

export default FocusCard
