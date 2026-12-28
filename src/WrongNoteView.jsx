import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import RecordingPlayer from './RecordingPlayer.jsx'
import SelfGrade from './SelfGrade.jsx'
import SimilarWords from './SimilarWords.jsx'
import { splitExample } from './questions.js'

const dateFormat = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'medium', timeStyle: 'short' })

// 블록(컴포넌트): 틀린 문제 하나
function WrongNote({ item, count, note, onForget }) {
  const example = splitExample(item)
  return (
    <li className="wrong-note">
      <div>
        <p><b className="record-word" lang="en" translate="no">{item.word}</b> {item.meaning} <span className="wrong-count">{count}번 틀림</span></p>
        {example && (
          <p className="example" lang="en" translate="no">{example.before}<u>{example.word}</u>{example.after}</p>
        )}
        {item.translation && <p className="translation">{item.translation}</p>}
        {note && (
          <dl>
            <div><dt>내가 고른 답</dt><dd>{note.choice ? <s>{note.choice}</s> : '고르지 않음'}</dd></div>
            <div><dt>정답</dt><dd><b>{note.answer}</b></dd></div>
          </dl>
        )}
        <SimilarWords item={item} />
      </div>
      <Button variant="outline" className="chip" aria-label={`${item.word} 오답노트에서 빼기`} onClick={onForget}>이제 알아요</Button>
    </li>
  )
}

// 블록(컴포넌트): 오답노트. 틀린 문제를 모아서 내가 고른 답과 정답을 나란히 보여 준다. 맨 아래에는 발음 녹음이 있다
// 스티커(props): wrong 틀린 단어와 횟수, notes 틀렸을 때 고른 답과 정답. 예: { rely: { choice: 'reject', answer: 'depend' } }
//               나머지는 단추를 눌렀을 때 App 에 알리는 함수
function WrongNoteView({ words, wrong, notes, recordings, onForgetWrong, onRetest, onSaveRecording, onDeleteRecording }) {
  // 많이 틀린 단어부터
  const wrongWords = words.filter((item) => wrong[item.word]).sort((a, b) => wrong[b.word] - wrong[a.word])

  return (
    <div className="sheet">
      <section>
        <h2>오답노트 {wrongWords.length > 0 && `${wrongWords.length}개`}</h2>
        {wrongWords.length === 0 ? (
          <p>아직 틀린 문제가 없어요. 시험에서 틀린 문제가 여기에 저절로 모여요.</p>
        ) : (
          <>
            <p>많이 틀린 것부터 보여 줘요. 다시 풀어서 맞히면 여기에서 저절로 빠져요.</p>
            <Button className="h-11 px-4 text-base" onClick={onRetest}>틀린 문제 다시 풀기</Button>
            <ul className="records">
              {wrongWords.map((item) => (
                <WrongNote key={item.word} item={item} count={wrong[item.word]} note={notes[item.word]} onForget={() => onForgetWrong(item.word)} />
              ))}
            </ul>
          </>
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

export default WrongNoteView
