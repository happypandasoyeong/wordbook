import { ArrowLeftRight, Eraser, Shuffle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

// 블록(컴포넌트): 외우기 화면의 검색창과 버튼들. 값은 모두 App 이 스티커(props)로 넘겨준다
function StudyTools({ query, onQuery, topics, topic, onTopic, isReversed, onReverse, onShuffle, onClearKnown, addButton }) {
  return (
    <>
      <div className="tools">
        <Input
          type="search"
          name="search"
          autoComplete="off"
          aria-label="단어 검색"
          placeholder="영어나 뜻으로 검색…"
          className="h-11 bg-background text-foreground md:text-base"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
        />
        {addButton}
      </div>
      <div className="controls">
        <div className="chips" role="group" aria-label="주제 고르기">
          {topics.map((name) => (
            <Button key={name} variant="outline" className="chip" aria-pressed={name === topic} onClick={() => onTopic(name)}>
              {name}
            </Button>
          ))}
        </div>
        <div className="chips" role="group" aria-label="외우는 방법">
          <Button variant="outline" className="chip" onClick={onShuffle}>
            <Shuffle aria-hidden="true" /> 순서 섞기
          </Button>
          <Button variant="outline" className="chip" aria-pressed={isReversed} onClick={onReverse}>
            <ArrowLeftRight aria-hidden="true" /> 뜻 보고 맞히기
          </Button>
          {onClearKnown && (
            <Button variant="outline" className="chip" onClick={onClearKnown}>
              <Eraser aria-hidden="true" /> 표시 지우기
            </Button>
          )}
        </div>
      </div>
    </>
  )
}

export default StudyTools
