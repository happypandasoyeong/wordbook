import { Button } from '@/components/ui/button'
import { ANSWERS, getToday, whenText } from './review.js'

// 블록(컴포넌트): 몰라요, 헷갈려요, 알아요 단추. 아래의 작은 글씨는 언제 다시 나오는지 알려 준다
// 스티커(props): word 단어, record 그 단어의 복습 기록(없을 수 있다), chosen 색칠해 둘 답, onAnswer 는 고른 답을 알리는 함수
function AnswerButtons({ word, record, chosen, onAnswer }) {
  const today = getToday()
  return (
    <div className="answers" role="group" aria-label={`${word}, 얼마나 아나요?`}>
      {ANSWERS.map(({ id, name }) => (
        <Button key={id} variant="outline" className="chip" data-answer={id} aria-pressed={chosen === id} onClick={() => onAnswer(id)}>
          <b>{name}</b> <small>{whenText(record, id, today)}</small>
        </Button>
      ))}
    </div>
  )
}

export default AnswerButtons
