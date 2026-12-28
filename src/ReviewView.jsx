import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import RecordingPlayer from './RecordingPlayer.jsx'
import SelfGrade from './SelfGrade.jsx'

const dateFormat = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'medium', timeStyle: 'short' })

// 블록(컴포넌트): 정리 화면. 틀린 단어, 시험 기록, 발음 녹음을 모아 보여 준다
function ReviewView({ words, wrong, tests, recordings, onForgetWrong, onRetest, onSaveRecording, onDeleteRecording }) {
  // 많이 틀린 단어부터
  const wrongWords = words.filter((item) => wrong[item.word]).sort((a, b) => wrong[b.word] - wrong[a.word])

  return (
    <div className="sheet">
      <section>
        <h2>틀린 단어</h2>
        {wrongWords.length === 0 ? (
          <p>틀린 단어가 없어요. 시험을 보면 틀린 단어가 여기에 모여요.</p>
        ) : (
          <>
            <Button className="h-11 px-4 text-base" onClick={onRetest}>틀린 단어로 시험 보기</Button>
            <ul className="records">
              {wrongWords.map((item) => (
                <li key={item.word}>
                  <div>
                    <p><b className="record-word" lang="en" translate="no">{item.word}</b> {item.meaning}</p>
                    {item.example && <p lang="en" translate="no">{item.example}</p>}
                    <p>{wrong[item.word]}번 틀림</p>
                  </div>
                  <Button variant="outline" className="chip" aria-label={`${item.word} 목록에서 빼기`} onClick={() => onForgetWrong(item.word)}>
                    목록에서 빼기
                  </Button>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section>
        <h2>시험 기록</h2>
        {tests.length === 0 ? (
          <p>아직 본 시험이 없어요.</p>
        ) : (
          <ul className="records">
            {tests.map((test) => (
              <li key={test.date}>
                <p>{dateFormat.format(test.date)}</p>
                <p><b>{test.total}문제 가운데 {test.right}개 맞음</b></p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2>발음 녹음</h2>
        {recordings.length === 0 ? (
          <p>아직 녹음이 없어요. ‘외우기’에서 단어를 열고 ‘발음 연습’을 눌러 보세요.</p>
        ) : (
          <ul className="records">
            {recordings.map((recording) => (
              <li key={recording.id}>
                <div className="grid min-w-0 flex-1 gap-3">
                  <p><b className="record-word" lang="en" translate="no">{recording.text}</b></p>
                  <p>
                    {dateFormat.format(recording.date)}, 자동 채점{' '}
                    {recording.score === null ? '없음' : <b>{recording.score}점</b>}
                  </p>
                  <RecordingPlayer blob={recording.blob} label={recording.text} />
                  <SelfGrade value={recording.selfGrade} onChange={(selfGrade) => onSaveRecording({ ...recording, selfGrade })} />
                </div>
                <Button variant="outline" className="chip" aria-label={`${recording.text} 녹음 삭제`} onClick={() => onDeleteRecording(recording)}>
                  <Trash2 aria-hidden="true" /> 삭제
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default ReviewView
