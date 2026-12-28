import { useCallback, useEffect, useState } from 'react'
import AddWordDialog from './AddWordDialog.jsx'
import AddWordForm from './AddWordForm.jsx'
import CatStage from './CatStage.jsx'
import ReviewView from './ReviewView.jsx'
import StudyHeader from './StudyHeader.jsx'
import StudyTools from './StudyTools.jsx'
import TestView from './TestView.jsx'
import WordCard from './WordCard.jsx'
import { HELLO, sceneForCall, sceneForKnown } from './catScenes.js'
import { shuffle } from './shuffle.js'
import { loadOld, loadRecordings, removeRecording, saveRecording } from './storage.js'
import { useLocalStorage } from './useLocalStorage.js'
import { words as firstWords } from './words.js'

const ALL = '전체'
const MY_TOPIC = '내 단어' // 직접 추가한 단어의 주제
const CARD_TIME = 1000 // 카드가 생기고 지워지는 시간(1000 = 1초). index.css 의 card-in, card-out 과 같다

// 오늘 날짜. 예: 2026-12-24
const getToday = () => new Date().toLocaleDateString('sv-SE')

// 저장해 둔 것이 오늘 기록이 아니면 빈 기록으로 새로 시작한다
const freshen = (record) => (record.date === getToday() ? record : { date: getToday(), words: [] })

// 틀린 단어 기록에서 단어 하나를 뺀다
const without = (record, word) => Object.fromEntries(Object.entries(record).filter(([name]) => name !== word))

// 저장해 둔 목록이 없을 때 쓸 첫 목록: 예전에 추가한 내 단어와 기본 단어를 하나로 합친다
function makeFirstWords() {
  const { myWords } = loadOld()
  const mine = myWords.map((item) => item.word.toLowerCase())
  return [...myWords, ...firstWords.filter((item) => !mine.includes(item.word))]
}

function App() {
  // 저장되는 스위치(useLocalStorage): 새로고침해도 남는 것들. 따옴표 안은 저장 상자 이름
  const [words, setWords] = useLocalStorage('wordbook-words', makeFirstWords) // 단어 목록. 카드는 모두 여기서 나온다
  const [known, setKnown] = useLocalStorage('wordbook-known', () => loadOld().known) // 외운 단어
  const [wrong, setWrong] = useLocalStorage('wordbook-wrong', () => loadOld().wrong) // 틀린 단어와 횟수
  const [tests, setTests] = useLocalStorage('wordbook-tests', () => loadOld().tests) // 시험 기록
  const [savedToday, setToday] = useLocalStorage('wordbook-today', () => loadOld().today) // 오늘 외운 단어
  const today = freshen(savedToday)
  const [recordings, setRecordings] = useState([]) // 발음 녹음

  // 스위치(useState): 지금 화면. 새로고침하면 처음으로 돌아가는 것들
  const [view, setView] = useState('외우기')
  const [testScope, setTestScope] = useState('전체 단어')
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState(ALL)
  const [isReversed, setIsReversed] = useState(false)
  const [newWord, setNewWord] = useState('') // 방금 추가해서 나타나는 중인 단어
  const [leaving, setLeaving] = useState([]) // 지워지는 중인 단어들
  const [callCount, setCallCount] = useState(0) // 고양이를 부른 횟수
  // 고양이 장면. 오늘 처음 열었다면 인사부터 한다
  const [scene, setScene] = useState(() => (savedToday.date === getToday() ? null : { id: 0, ...HELLO }))
  const clearScene = useCallback(() => setScene(null), [])

  // 처음 켤 때 한 번, 오늘 날짜를 적어 둔다. 다음에 열 때 오늘 처음인지 알 수 있다
  useEffect(() => {
    setToday(freshen)
  }, [setToday])

  // 처음 켤 때 한 번, 저장해 둔 녹음을 최신 순서로 꺼내 온다
  useEffect(() => {
    loadRecordings()
      .then((list) => setRecordings(list.sort((a, b) => b.date - a.date)))
      .catch(() => {}) // 녹음 상자를 못 여는 브라우저라면 빈 목록으로 둔다
  }, [])

  const topics = [ALL, MY_TOPIC, ...new Set(firstWords.map((item) => item.topic))].filter(
    (name) => name === ALL || words.some((item) => item.topic === name),
  )
  const nowTopic = topics.includes(topic) ? topic : ALL
  const knownCount = words.filter((item) => known.includes(item.word)).length

  // 고른 주제이면서, 영어나 뜻에 검색한 글자가 들어 있는 단어만 고른다
  const search = query.trim().toLowerCase()
  const foundWords = words.filter(
    (item) =>
      (nowTopic === ALL || item.topic === nowTopic) &&
      (item.word.toLowerCase().includes(search) || item.meaning.includes(search)),
  )

  function changeView(nextView, scope = '전체 단어') {
    setTestScope(scope)
    setView(nextView)
    window.scrollTo(0, 0)
  }

  function addWord(word) {
    setWords([{ ...word, topic: MY_TOPIC }, ...words])
    setQuery('') // 검색이나 주제를 고른 중이었다면 풀어서 새 단어가 바로 보이게 한다
    setTopic(ALL)
    setNewWord(word.word)
    setTimeout(() => setNewWord((now) => (now === word.word ? '' : now)), CARD_TIME)
  }

  // 카드가 접히는 효과가 끝난 뒤에 목록에서 뺀다. 움직임 줄이기 설정이면 바로 뺀다
  function deleteWord(word) {
    if (!window.confirm(`“${word}” 단어를 지울까요? 되돌릴 수 없어요.`)) return
    const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setLeaving((list) => [...list, word])
    setTimeout(() => {
      setWords((list) => list.filter((item) => item.word !== word))
      setKnown((list) => list.filter((item) => item !== word))
      setWrong((list) => without(list, word))
      setLeaving((list) => list.filter((item) => item !== word))
    }, isStill ? 0 : CARD_TIME)
  }

  // 고양이를 무대로 부른다. id 가 매번 달라야 같은 자세라도 다시 튀어나온다
  function playCat(nextScene) {
    setScene({ id: Date.now(), ...nextScene })
  }

  function callCat() {
    playCat(sceneForCall(callCount))
    setCallCount(callCount + 1)
  }

  function toggleKnown(word) {
    const record = freshen(savedToday)
    if (known.includes(word)) {
      setKnown(known.filter((item) => item !== word))
      setToday({ ...record, words: record.words.filter((item) => item !== word) })
      return
    }
    const todayWords = [...record.words, word]
    setKnown([...known, word])
    setToday({ ...record, words: todayWords })
    playCat(sceneForKnown({ todayCount: todayWords.length, isAllDone: knownCount + 1 === words.length }))
  }

  function clearKnown() {
    if (window.confirm('외운 표시를 모두 지울까요? 단어는 그대로 남아요.')) {
      setKnown([])
      setToday({ date: getToday(), words: [] })
    }
  }

  function forgetWrong(word) {
    setWrong(without(wrong, word))
  }

  // 시험이 끝나면: 틀린 단어는 횟수를 하나 늘리고, 맞힌 단어는 틀린 목록에서 뺀다
  function finishTest(result) {
    const nextWrong = { ...wrong }
    for (const word of result.wrong) nextWrong[word] = (nextWrong[word] ?? 0) + 1
    for (const word of result.right) delete nextWrong[word]
    setWrong(nextWrong)
    setTests([{ date: Date.now(), total: result.right.length + result.wrong.length, right: result.right.length }, ...tests])
  }

  // 녹음을 상자에 넣는다. 이미 있는 녹음이면(내 평가를 바꿨을 때) 새것으로 바꾼다
  async function keepRecording(recording) {
    setRecordings((list) =>
      list.some((item) => item.id === recording.id)
        ? list.map((item) => (item.id === recording.id ? recording : item))
        : [recording, ...list],
    )
    try {
      await saveRecording(recording)
      return true
    } catch {
      return false
    }
  }

  async function deleteRecording(recording) {
    if (!window.confirm('이 녹음을 삭제할까요? 되돌릴 수 없어요.')) return
    try {
      await removeRecording(recording.id)
      setRecordings((list) => list.filter((item) => item.id !== recording.id))
    } catch {
      window.alert('녹음을 삭제하지 못했어요. 새로고침한 뒤 다시 해 보세요.')
    }
  }

  return (
    <main>
      <StudyHeader total={words.length} knownCount={knownCount} todayCount={today.words.length} view={view} onChangeView={changeView} onCallCat={callCat}>
        {view === '외우기' && (
          <StudyTools
            query={query}
            onQuery={setQuery}
            topics={topics}
            topic={nowTopic}
            onTopic={setTopic}
            isReversed={isReversed}
            onReverse={() => setIsReversed(!isReversed)}
            onShuffle={() => setWords(shuffle(words))}
            onClearKnown={knownCount > 0 ? clearKnown : undefined}
            addForm={
              <AddWordForm words={words} onAdd={addWord}>
                <AddWordDialog words={words} onAdd={addWord} />
              </AddWordForm>
            }
          />
        )}
      </StudyHeader>

      {view === '외우기' && (
        <>
          {/* 화면 읽어 주는 프로그램에게 지금 몇 개가 보이는지 알려 준다 */}
          <p className="sr-only" role="status">단어 {foundWords.length}개</p>
          <ul className="pages">
            {/* 목록(words)에서 고른 단어마다 카드를 한 장씩 찍어 낸다 */}
            {/* 방향을 바꾸면 key 도 바뀌어 모두 다시 덮인다 */}
            {foundWords.map((item) => (
              <WordCard
                key={`${isReversed}-${item.word}`}
                item={item}
                isReversed={isReversed}
                isKnown={known.includes(item.word)}
                onToggleKnown={() => toggleKnown(item.word)}
                isNew={item.word === newWord}
                isLeaving={leaving.includes(item.word)}
                onDelete={() => deleteWord(item.word)}
                onSaveRecording={keepRecording}
              />
            ))}
          </ul>
          {foundWords.length === 0 && (
            <p className="empty">맞는 단어가 없어요. 다른 글자로 검색하거나 단어를 추가해 보세요.</p>
          )}
        </>
      )}

      {view === '시험' && (
        <TestView words={words} known={known} wrong={wrong} firstScope={testScope} onFinish={finishTest} onReview={() => changeView('정리')} />
      )}

      {view === '정리' && (
        <ReviewView
          words={words}
          wrong={wrong}
          tests={tests}
          recordings={recordings}
          onForgetWrong={forgetWrong}
          onRetest={() => changeView('시험', '틀린 단어')}
          onSaveRecording={keepRecording}
          onDeleteRecording={deleteRecording}
        />
      )}

      <CatStage scene={scene} onEnd={clearScene} />
    </main>
  )
}

export default App
