import { useState } from 'react'
import { Volume2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import AnswerButtons from './AnswerButtons.jsx'
import BigCard from './BigCard.jsx'
import { Danbi } from './Danbi.jsx'
import { canSpeak, speak } from './speech.js'

// 블록(컴포넌트): 오늘의 복습. 복습 날이 된 단어를 한 장씩 보여 준다
// 스티커(props): words 오늘 복습할 단어들, reviews 복습 기록, onAnswer 는 고른 답을 App 에 알리는 함수
//               onHome, onStudy 는 다 끝낸 뒤의 단추를 눌렀을 때 알리는 함수
function ReviewView({ words, reviews, onAnswer, onHome, onStudy }) {
  // 들어올 때의 단어들로 줄을 세운다. 답하면 맨 앞이 빠지고, '몰라요'면 맨 뒤로 간다
  const [queue, setQueue] = useState(words)
  const [isOpen, setIsOpen] = useState(false)
  const [turn, setTurn] = useState(0) // 답한 횟수. 한 장만 남아도 카드가 새로 나오게 한다
  const [total] = useState(words.length)
  const item = queue[0]

  function answer(id) {
    onAnswer(item, id)
    setQueue(id === 'again' ? [...queue.slice(1), item] : queue.slice(1))
    setIsOpen(false)
    setTurn(turn + 1)
  }

  if (!item) {
    return (
      <div className="today">
        <div className="today-cat"><Danbi pose={total > 0 ? 'cheer' : 'listen'} /></div>
        <h2 role="status">{total > 0 ? '오늘의 복습 끝!' : '오늘은 복습이 없어요'}</h2>
        <p className="today-count">{total > 0 ? `${total}개를 다시 봤어요. 잊을 때쯤 또 알려 줄게요.` : '단어를 외우면 내일부터 복습이 나와요.'}</p>
        <div className="today-actions">
          <Button className="today-main" onClick={onStudy}>오늘 단어 외우기</Button>
          <Button variant="outline" className="chip" onClick={onHome}>홈으로</Button>
        </div>
      </div>
    )
  }

  return (
    <section className="focus" aria-label="오늘의 복습">
      <div className="focus-bar review-title">
        <h2>오늘의 복습</h2>
        {canSpeak && (
          <Button variant="outline" className="chip" aria-label={`${item.word} 발음 듣기`} onClick={() => speak(item.word)}>
            <Volume2 aria-hidden="true" /> 듣기
          </Button>
        )}
      </div>
      <BigCard key={turn} item={item} count={`${queue.length}개 남음`} isOpen={isOpen} onFlip={() => setIsOpen(!isOpen)} />
      {/* 먼저 떠올려 보도록, 답을 본 뒤에 단추 세 개가 나온다 */}
      {isOpen ? (
        <AnswerButtons word={item.word} record={reviews[item.word]} onAnswer={answer} />
      ) : (
        <Button className="review-open" onClick={() => setIsOpen(true)}>답 보기</Button>
      )}
    </section>
  )
}

export default ReviewView
