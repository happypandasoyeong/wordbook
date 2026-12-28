import { useEffect, useRef, useState } from 'react'
import { Mic, Square, Volume2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { AudioLines } from 'lucide-react'
import { listMics, loadMicId, saveMicId } from './mic.js'
import RecordingPlayer from './RecordingPlayer.jsx'
import SelfGrade from './SelfGrade.jsx'
import { canGrade, canSpeak, gradeSpeech, speak, startRecording, stopSpeaking } from './speech.js'

// 점수를 쉬운 말로 바꾼다
function describe(score) {
  if (score >= 90) return '또렷하게 들렸어요.'
  if (score >= 60) return '거의 맞게 들렸어요. 한 번 더 해 보세요.'
  return '다르게 들렸어요. 먼저 듣고 천천히 따라 해 보세요.'
}

function describeMicError(error) {
  if (error.name === 'NotAllowedError') return '마이크를 쓸 수 없어요. 주소창 왼쪽 아이콘을 눌러 마이크를 허용해 주세요.'
  if (error.name === 'NotFoundError') return '마이크를 찾지 못했어요. 마이크가 연결되어 있는지 확인해 주세요.'
  return '녹음을 시작하지 못했어요. 다른 프로그램이 마이크를 쓰고 있는지 확인해 주세요.'
}

// 블록(컴포넌트): 발음 연습 창의 내용. 창을 닫으면 함께 사라지면서 마이크도 꺼진다
function PracticePanel({ item, onSave }) {
  // 스위치(useState)
  const [target, setTarget] = useState('단어') // 무엇을 말할지: 단어 또는 예문
  const [isGrading, setIsGrading] = useState(canGrade) // 자동 채점을 쓸지
  const [step, setStep] = useState('준비') // 준비 → 녹음 → 채점 → 준비
  const [result, setResult] = useState(null) // 방금 녹음한 것
  const [problem, setProblem] = useState('') // 안내할 문제
  const [mics, setMics] = useState([]) // 고를 수 있는 마이크들
  const [micId, setMicId] = useState(loadMicId) // 고른 마이크. 비어 있으면 자동
  const levelBar = useRef(null) // 소리 막대

  const session = useRef(null) // 지금 하고 있는 녹음
  const isHere = useRef(true) // 창이 아직 열려 있는지

  useEffect(() => {
    isHere.current = true
    listMics().then(setMics).catch(() => {})
    return () => {
      isHere.current = false
      session.current?.cancel()
      stopSpeaking()
    }
  }, [])

  const text = target === '단어' ? item.word : item.example
  const isBusy = step !== '준비'

  async function handleRecord() {
    stopSpeaking()
    setProblem('')
    setResult(null)
    setStep('마이크')
    try {
      session.current = await startRecording({
        isGrading,
        micId,
        onLevel: (level) => {
          // 작은 소리도 잘 보이게 제곱근으로 늘려서 막대 길이로 바꾼다
          if (levelBar.current) levelBar.current.style.transform = `scaleX(${Math.sqrt(level)})`
        },
      })
      if (!isHere.current) return session.current.cancel()
      setStep('녹음')
      listMics().then(setMics).catch(() => {})
      const { blob, isSilent, heard, failed } = await session.current.finished
      if (!isHere.current) return

      const grade = gradeSpeech(text, heard)
      if (isSilent) {
        // 소리가 없는 녹음은 저장하지 않는다
        setProblem('녹음에 소리가 들어오지 않았어요. 아래 ‘마이크’에서 다른 마이크를 고른 뒤 다시 녹음해 보세요.')
        return
      }
      if (isGrading && failed && grade.score === null) {
        setProblem('자동 채점에 연결하지 못했어요. 녹음은 저장했으니 듣고 직접 평가해 보세요.')
      } else if (isGrading && grade.score === null) {
        setProblem('말소리를 알아듣지 못했어요. 마이크에 조금 더 가까이 말해 보세요.')
      }
      const recording = { id: crypto.randomUUID(), date: Date.now(), word: item.word, target, text, blob, ...grade, selfGrade: '' }
      setResult(recording)
      if (!(await onSave(recording))) setProblem('녹음을 저장하지 못했어요. 이 창을 닫기 전까지만 들을 수 있어요.')
    } catch (error) {
      if (isHere.current) setProblem(describeMicError(error))
    } finally {
      session.current = null
      if (isHere.current) setStep('준비')
    }
  }

  function handleStop() {
    setStep('채점')
    session.current?.stop()
  }

  function handleSelfGrade(selfGrade) {
    const graded = { ...result, selfGrade }
    setResult(graded)
    onSave(graded)
  }

  return (
    <div className="grid gap-5">
      {item.example && (
        <div className="chips" role="group" aria-label="연습할 것">
          {['단어', '예문'].map((name) => (
            <Button
              key={name}
              variant="outline"
              className="chip"
              aria-pressed={name === target}
              disabled={isBusy}
              onClick={() => {
                setTarget(name)
                setResult(null)
                setProblem('')
              }}
            >
              {name}
            </Button>
          ))}
        </div>
      )}

      <p className="practice-text" data-long={target === '예문'} lang="en" translate="no">{text}</p>

      <div className="chips">
        {canSpeak && (
          <Button variant="outline" className="chip" disabled={isBusy} onClick={() => speak(text)}>
            <Volume2 aria-hidden="true" /> 먼저 듣기
          </Button>
        )}
        {step === '녹음' ? (
          <Button className="h-11 px-4 text-base" onClick={handleStop}>
            <Square aria-hidden="true" /> 녹음 끝내기
          </Button>
        ) : (
          <Button className="h-11 px-4 text-base" disabled={isBusy} onClick={handleRecord}>
            <Mic aria-hidden="true" /> {result ? '다시 녹음하기' : '녹음 시작'}
          </Button>
        )}
      </div>

      {/* 상태가 바뀌면 화면 읽어 주는 프로그램도 알려 준다 */}
      <div role="status" className="grid gap-2 text-base">
        {step === '녹음' && <AudioLines className="mx-auto size-12" aria-label="녹음 중" />}
        {step === '녹음' && <p>녹음하고 있어요. 다 말했으면 ‘녹음 끝내기’를 누르세요. (최대 15초)</p>}
        {step === '녹음' && (
          <div className="track" aria-hidden="true"><div ref={levelBar} className="level" /></div>
        )}
        {step === '녹음' && <p>말할 때 막대가 움직이면 목소리가 잘 들어오는 거예요.</p>}
        {step === '채점' && <p>{isGrading ? '채점하고 있어요…' : '저장하고 있어요…'}</p>}
        {problem && <p className="text-destructive">{problem}</p>}
        {result && result.score !== null && (
          <>
            <p className="score">{result.score}점</p>
            <p>{describe(result.score)}</p>
            <p>들린 말: <span lang="en" translate="no">{result.heardText}</span></p>
            {target === '예문' && result.missed.length > 0 && (
              <p>다시 말해 볼 낱말: <b lang="en" translate="no">{result.missed.join(', ')}</b></p>
            )}
          </>
        )}
      </div>

      {result && (
        <div className="grid gap-3">
          <RecordingPlayer blob={result.blob} label={result.text} />
          <SelfGrade value={result.selfGrade} onChange={handleSelfGrade} />
        </div>
      )}

      <div className="grid gap-1 border-t pt-4 text-sm leading-relaxed">
        {mics.length > 1 && (
          <label className="mb-2 grid gap-2 text-base">
            마이크
            <select
              name="mic"
              className="h-11 w-full min-w-0 rounded-sm border border-input bg-background px-3 text-foreground"
              value={mics.some((mic) => mic.id === micId) ? micId : ''}
              disabled={isBusy}
              onChange={(event) => {
                setMicId(event.target.value)
                saveMicId(event.target.value)
                setProblem('')
              }}
            >
              <option value="">자동으로 고르기</option>
              {mics.map((mic) => (
                <option key={mic.id} value={mic.id}>{mic.name}</option>
              ))}
            </select>
          </label>
        )}
        {canGrade ? (
          <>
            <label className="flex min-h-11 items-center gap-2 text-base">
              <input type="checkbox" className="size-5 accent-primary" checked={isGrading} disabled={isBusy} onChange={(event) => setIsGrading(event.target.checked)} />
              자동 채점 쓰기
            </label>
            <p>자동 채점을 켜면 목소리가 브라우저 회사(크롬은 구글, 엣지는 마이크로소프트)의 서버로 보내질 수 있어요. 끄면 녹음만 해요.</p>
          </>
        ) : (
          <p>이 브라우저는 자동 채점을 지원하지 않아요. 녹음을 듣고 직접 평가하거나, 크롬이나 엣지에서 열어 보세요.</p>
        )}
        <p>녹음 파일은 이 브라우저에만 저장돼요.</p>
      </div>
    </div>
  )
}

// 블록(컴포넌트): 발음 연습 버튼과 창
function PracticeDialog({ item, onSave }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="chip" aria-label={`${item.word} 발음 연습`}>
          <Mic aria-hidden="true" /> <span>발음 연습</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain p-6 sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">발음 연습</DialogTitle>
          <DialogDescription className="text-base">먼저 듣고, 따라 말하며 녹음해 보세요.</DialogDescription>
        </DialogHeader>
        <PracticePanel item={item} onSave={onSave} />
      </DialogContent>
    </Dialog>
  )
}

export default PracticeDialog
