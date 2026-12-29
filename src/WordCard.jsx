import { useEffect, useRef, useState } from 'react'
import { Check, Square, Trash2, Volume2 } from 'lucide-react'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import PracticeDialog from './PracticeDialog.jsx'
import SimilarWords from './SimilarWords.jsx'
import { splitExample } from './questions.js'
import { canSpeak, speak } from './speech.js'

// 블록(컴포넌트): 단어 한 줄
// 스티커(props): item 단어 하나(단어, 뜻, 예문...), isKnown 외웠는지, isReversed 뜻을 보고 영어를 맞히는 중인지
//               isNew 방금 추가했는지, isLeaving 지워지는 중인지
//               onToggleKnown, onDelete, onSaveRecording 은 App 에 알리는 함수
function WordCard({ item, isKnown, isReversed, isNew, isLeaving, onToggleKnown, onDelete, onSaveRecording }) {
  // 스위치(useState): 답이 보이면 true, 숨으면 false. 처음에는 숨김
  const [isOpen, setIsOpen] = useState(false)

  // 새 카드가 화면 밖에 생기면 보이는 곳까지 따라간다
  const card = useRef(null)
  useEffect(() => {
    if (isNew) card.current.scrollIntoView({ block: 'nearest' })
  }, [isNew])

  // translate="no": 브라우저 자동 번역이 영어 단어를 바꿔 버리지 않게 한다
  const english = <span lang="en" translate="no">{item.word}</span>
  const example = splitExample(item)

  return (
    // inert: 지워지는 동안에는 눌리지 않는다
    <Card component="li" ref={card} className="word-card" data-open={isOpen} data-known={isKnown} data-new={isNew} data-leaving={isLeaving} inert={isLeaving}>
      <div className="word-row">
        <button type="button" className="flip" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
          {/* 왼쪽: 문제. 외운 단어에는 형광펜을 칠한다 */}
          <strong className="question">
            <span className="marker">{isReversed ? item.meaning : english}</span>
          </strong>
          {/* 오른쪽: 답. 가려져 있을 때는 화면 읽어 주는 프로그램도 읽지 않게 한다 */}
          <span className="answer" aria-hidden={!isOpen}>{isReversed ? english : item.meaning}</span>
        </button>
        {/* 답을 덮는 필름 */}
        <span className="film" />
        {isKnown && <span className="known-check"><Check aria-hidden="true" /></span>}
        {/* 늘 보이는 단추: 외웠어요, 지우기 */}
        <div className="card-actions">
          <Button variant="outlined" className="chip known-button" aria-label={`${item.word} 외웠어요`} aria-pressed={isKnown} onClick={onToggleKnown}>
            {isKnown ? <Check aria-hidden="true" /> : <Square aria-hidden="true" />} 외웠어요
          </Button>
          <Button variant="outlined" className="chip delete-button" aria-label={`${item.word} 지우기`} onClick={onDelete}>
            <Trash2 aria-hidden="true" /> <span>지우기</span>
          </Button>
        </div>
      </div>

      {/* 답을 열었을 때만 나오는 예문과 버튼들 */}
      {isOpen && (
        <div className="detail">
          <SimilarWords item={item} />
          {example && (
            <p className="example" lang="en" translate="no">
              {example.before}<b>{example.word}</b>{example.after}
            </p>
          )}
          {!example && item.example && <p className="example" lang="en" translate="no">{item.example}</p>}
          {item.translation && <p className="translation">{item.translation}</p>}
          <div className="chips">
            {canSpeak && (
              <Button variant="outlined" className="chip" aria-label={`${item.word} 발음 듣기`} onClick={() => speak(item.word)}>
                <Volume2 aria-hidden="true" /> 듣기
              </Button>
            )}
            <PracticeDialog item={item} onSave={onSaveRecording} />
          </div>
        </div>
      )}
    </Card>
  )
}

export default WordCard
