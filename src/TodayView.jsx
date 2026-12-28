import { Headphones } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Danbi } from './Danbi.jsx'
import { sceneForToday } from './catScenes.js'
import { canSpeak } from './speech.js'

// 블록(컴포넌트): '오늘 단어 시작!'을 누르면 나오는 화면. 오늘의 주제와 지금 할 일 하나를 크게 보여 준다
// 스티커(props): day 오늘 공부할 DAY, topic 그날의 주제, total 과 knownCount 는 그날 단어 수와 외운 수
//               nextTest 는 이어서 볼 시험. 아직 단어를 외울 차례면 비어 있다. isFinished 는 준비된 DAY 를 모두 끝냈는지
//               onStudy, onListen, onTest 는 단추를 눌렀을 때 App 에 알리는 함수
function TodayView({ day, topic, total, knownCount, nextTest, isFinished, onStudy, onListen, onTest }) {
  const scene = sceneForToday({ isFinished, isTestTime: Boolean(nextTest), isStarted: knownCount > 0 })

  return (
    <div className="today">
      <div className="today-cat"><Danbi pose={scene.pose} /></div>
      <p className="cat-says">{scene.text}</p>
      <h2>DAY {day}<span>{topic}</span></h2>
      <p className="today-count">외운 단어 {knownCount} / {total}</p>
      <div className="today-actions">
        {nextTest ? (
          <Button className="today-main" onClick={onTest}>{nextTest.name} 보기</Button>
        ) : (
          <Button className="today-main" onClick={() => onStudy(day)}>{isFinished ? '다시 보기' : knownCount > 0 ? '이어서 외우기' : '시작하기'}</Button>
        )}
        {canSpeak && (
          <Button variant="outline" className="chip" onClick={onListen}>
            <Headphones aria-hidden="true" /> 듣고 외우기
          </Button>
        )}
      </div>
    </div>
  )
}

export default TodayView
