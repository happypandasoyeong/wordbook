import { ArrowLeftRight, Eraser, List, RectangleHorizontal, Shuffle } from 'lucide-react'
import { Button } from '@/components/ui/button'

// 블록(컴포넌트): 외우는 방법을 고르는 단추들
// 스티커(props): isReversed 뜻을 보고 맞히는 중인지, isList 목록으로 보는 중인지, 나머지는 누르면 App 에 알리는 함수
function StudyOptions({ isReversed, onReverse, onShuffle, onClearKnown, isList, onToggleList }) {
  return (
    <div className="controls">
      <div className="chips" role="group" aria-label="외우는 방법">
        <Button variant="outline" className="chip" onClick={onShuffle}>
          <Shuffle aria-hidden="true" /> 순서 섞기
        </Button>
        <Button variant="outline" className="chip" aria-pressed={isReversed} onClick={onReverse}>
          <ArrowLeftRight aria-hidden="true" /> 뜻 보고 맞히기
        </Button>
        {isList && onClearKnown && (
          <Button variant="outline" className="chip" onClick={onClearKnown}>
            <Eraser aria-hidden="true" /> 표시 지우기
          </Button>
        )}
        <Button variant="outline" className="chip" onClick={onToggleList}>
          {isList ? <RectangleHorizontal aria-hidden="true" /> : <List aria-hidden="true" />} {isList ? '카드 보기' : '목록 보기'}
        </Button>
      </div>
    </div>
  )
}

export default StudyOptions
