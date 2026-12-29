import { useCallback, useEffect, useState } from 'react'
import Button from '@mui/material/Button'
import AddWordDialog from './AddWordDialog.jsx'
import AddWordForm from './AddWordForm.jsx'
import CatStage from './CatStage.jsx'
import DayEndView from './DayEndView.jsx'
import DayPicker from './DayPicker.jsx'
import FocusCard from './FocusCard.jsx'
import HomeView, { HomeHeader } from './HomeView.jsx'
import MenuButton from './MenuButton.jsx'
import PhoneHeader from './PhoneHeader.jsx'
import QuizView from './QuizView.jsx'
import ReviewView from './ReviewView.jsx'
import StudyHeader from './StudyHeader.jsx'
import StudyOptions from './StudyOptions.jsx'
import StudyTools from './StudyTools.jsx'
import TabBar from './TabBar.jsx'
import TestView from './TestView.jsx'
import TodayView from './TodayView.jsx'
import WordCard from './WordCard.jsx'
import WrongNoteView from './WrongNoteView.jsx'
import { sceneForCall, sceneForKnown } from './catScenes.js'
import { isFirstOfLevel, testsOf } from './plan.js'
import { getToday, isDue, nextReview, nextReviewDay, planOldWords } from './review.js'
import { shuffle } from './shuffle.js'
import { loadRecordings, removeRecording, saveRecording } from './storage.js'
import { useIsPhone } from './useIsPhone.js'
import { useLocalStorage } from './useLocalStorage.js'
import { updateWordFile } from './wordFile.js'
import firstWords from './words.json' // 모두에게 보이는 단어

const ABOUT = '지텔프 주관사와 관계없는 개인 연습용 단어장이에요. 단어와 예문은 공식 목록이나 기출이 아니에요.'
const MY_SHELF = '내 단어' // 직접 추가한 단어를 모아 보는 곳
const CARD_TIME = 1000 // 카드가 생기고 지워지는 시간(1000 = 1초). index.css 의 card-in, card-out 과 같다

// 틀린 단어 기록이나 복습 기록에서 단어 하나를 뺀다
const without = (record, word) => Object.fromEntries(Object.entries(record).filter(([name]) => name !== word))

function App() {
  // 저장되는 스위치(useLocalStorage): 새로고침해도 남는 것들. 따옴표 안은 저장 상자 이름
  const [myWords, setMyWords] = useLocalStorage('gtelp-my-words', []) // 직접 추가한 단어
  const [deleted, setDeleted] = useLocalStorage('gtelp-deleted', []) // 지운 기본 단어
  const [known, setKnown] = useLocalStorage('gtelp-known', []) // 외운 단어
  const [wrong, setWrong] = useLocalStorage('gtelp-wrong', {}) // 틀린 단어와 횟수. 예: { assist: 2 }
  const [wrongNotes, setWrongNotes] = useLocalStorage('gtelp-wrong-notes', {}) // 오답노트: 틀렸을 때 고른 답과 정답
  // 단어마다 다음 복습 날. 예: { admire: { step: 1, due: '2026-12-31', answer: 'know' } }. 처음 한 번은 예전 기록으로 채운다
  const [reviews, setReviews] = useLocalStorage('gtelp-review', () => planOldWords([...new Set([...Object.keys(wrong), ...known])], getToday()))
  const [tests, setTests] = useLocalStorage('gtelp-tests', []) // 시험 기록
  const [done, setDone] = useLocalStorage('gtelp-done-topics', {}) // 끝낸 시험과 최고 점수. 예: { 'daily-1': { right: 8, total: 10 } }
  const [dayEnd, setDayEnd] = useLocalStorage('gtelp-day-end', null) // 마지막으로 끝낸 DAY 와 날짜. 예: { day: 1, date: '2026-12-28' }
  const [savedShelf, setShelf] = useLocalStorage('gtelp-shelf', 1) // 지금 보는 DAY 숫자, 또는 '내 단어'
  const [isList, setIsList] = useLocalStorage('gtelp-list', false) // 목록으로 볼지, 한 장씩 볼지
  const [nowWord, setNowWord] = useLocalStorage('gtelp-now', '') // 카드로 보고 있는 단어
  const [recordings, setRecordings] = useState([]) // 발음 녹음

  // 스위치(useState): 지금 화면. 새로고침하면 처음으로 돌아가는 것들
  const [view, setView] = useState('홈')
  const isPhone = useIsPhone() // 휴대폰 크기인지
  const [isAutoPlay, setIsAutoPlay] = useState(false) // 카드를 열자마자 읽어 줄지
  const [isSheetOpen, setIsSheetOpen] = useState(false) // 휴대폰에서 DAY 고르는 창이 열렸는지
  const [firstTest, setFirstTest] = useState(null) // 시험 화면에서 바로 시작할 시험
  const [quizDay, setQuizDay] = useState(1) // 카드 퀴즈로 풀 DAY
  const [query, setQuery] = useState('')
  const [order, setOrder] = useState([]) // 섞은 순서. 비어 있으면 원래 순서
  const [isReversed, setIsReversed] = useState(false)
  const [newWord, setNewWord] = useState('') // 방금 추가해서 나타나는 중인 단어
  const [leaving, setLeaving] = useState([]) // 지워지는 중인 단어들
  const [callCount, setCallCount] = useState(0) // 응원 문구를 본 횟수
  const [scene, setScene] = useState(null) // 학습 알림
  const clearScene = useCallback(() => setScene(null), [])

  // 처음 켤 때 한 번, 저장해 둔 녹음을 최신 순서로 꺼내 온다
  useEffect(() => {
    loadRecordings()
      .then((list) => setRecordings(list.sort((a, b) => b.date - a.date)))
      .catch(() => {}) // 녹음 상자를 못 여는 브라우저라면 빈 목록으로 둔다
  }, [])

  // 내 컴퓨터에서 쓸 때는 직접 추가한 단어를 words.json 에도 적는다. 이미 있는 단어는 다시 적지 않는다
  useEffect(() => {
    if (myWords.length > 0) updateWordFile({ add: myWords })
  }, [myWords])

  // 단어 목록 하나: 이 브라우저에서 추가한 단어 + words.json 에서 지우지 않은 단어. 카드와 시험은 모두 여기서 나온다
  const mine = myWords.map((item) => item.word.toLowerCase())
  const words = [...myWords, ...firstWords.filter((item) => !deleted.includes(item.word) && !mine.includes(item.word.toLowerCase()))]
  const extraWords = words.filter((item) => !item.day) // DAY 가 없는 단어. '내 단어' 에 모인다
  const knownCount = words.filter((item) => known.includes(item.word)).length

  // 그날 봐야 하는 시험과 거기에 나올 단어
  const testsFor = (day) =>
    testsOf(day)
      .map((test) => ({ ...test, words: words.filter((item) => item.day >= test.from && item.day <= test.to) }))
      .filter((test) => test.words.length > 0)

  // DAY 의 상태: 단어가 있는지, 시험을 다 끝냈는지, 열렸는지 (단계의 첫날이거나, 앞의 날을 끝냈으면 열린다)
  const topicOf = (day) => firstWords.find((item) => item.day === day)?.topic
  const hasWords = (day) => firstWords.some((item) => item.day === day)
  const isDone = (day) => hasWords(day) && testsFor(day).every((test) => done[test.id])
  const isOpen = (day) => hasWords(day) && (isFirstOfLevel(day) || isDone(day - 1))

  // 지금 볼 곳. 저장해 둔 곳이 없어졌으면 DAY 1 로 간다
  const shelf = (savedShelf === MY_SHELF ? extraWords.length > 0 : isOpen(savedShelf)) ? savedShelf : 1
  const shelfWords = words.filter((item) => (shelf === MY_SHELF ? !item.day : item.day === shelf))
  const shelfName = shelf === MY_SHELF ? MY_SHELF : `DAY ${shelf}`
  // 시험은 지금 보는 DAY 로 본다. 내 단어를 보는 중이면 아직 안 끝낸 첫 DAY 로 본다
  const openDays = [...new Set(firstWords.filter((item) => item.day).map((item) => item.day))].filter(isOpen)
  const today = openDays.find((day) => !isDone(day)) ?? openDays.at(-1) // 오늘 공부할 DAY. 다 끝냈으면 마지막 DAY
  const studyDay = shelf === MY_SHELF ? today : shelf

  // 오늘 이미 하루치를 끝냈으면 홈에 마무리 화면을 보여 준다. 날짜가 바뀌면 다시 시작 화면이 나온다
  const endedDay = dayEnd?.date === getToday() && isDone(dayEnd.day) ? dayEnd.day : null
  const homeDay = endedDay ?? today
  const homeWords = words.filter((item) => item.day === homeDay)
  const remainingWords = homeWords.filter((item) => !known.includes(item.word))
  const homeKnown = homeWords.length - remainingWords.length
  const homeTests = testsFor(homeDay)
  // 모든 단어에 답했거나(알아요, 헷갈려요, 몰라요) 시험을 하나라도 봤으면, 남은 시험을 볼 차례다
  const isTestTime = homeWords.every((item) => known.includes(item.word) || reviews[item.word]) || homeTests.some((test) => done[test.id])

  // 오늘의 복습: 복습 날이 된 단어. 오래 밀린 것부터
  const dueWords = words
    .filter((item) => isDue(reviews[item.word], getToday()))
    .sort((a, b) => reviews[a.word].due.localeCompare(reviews[b.word].due))
  const nextReviews = nextReviewDay(words.map((item) => reviews[item.word]), getToday())

  const wrongWords = words.filter((item) => wrong[item.word])
  const practices = [
    { id: 'wrong', name: '오답노트 복습', words: wrongWords, count: 20 },
    { id: 'unknown', name: '배운 DAY에서 못 외운 단어', words: words.filter((item) => openDays.includes(item.day) && !known.includes(item.word)), count: 20 },
    { id: 'mine', name: '내 단어 시험', words: extraWords, count: 20 },
  ].filter((test) => test.words.length > 0)

  // 검색 중이면 모든 단어에서 찾고, 아니면 고른 DAY 의 단어만 보여 준다
  const search = !isList ? '' : query.trim().toLowerCase()
  const foundWords = search
    ? words.filter((item) => item.word.toLowerCase().includes(search) || item.meaning.includes(search))
    : shelfWords.toSorted((a, b) => order.indexOf(a.word) - order.indexOf(b.word))

  // 카드로 볼 차례. 보던 단어가 이 DAY 에 없으면 첫 단어부터 본다
  const place = Math.max(0, foundWords.findIndex((item) => item.word === nowWord))
  const shelfTitle = `${shelfName} ${topicOf(shelf) ?? ''}`

  function changeView(nextView, test = null) {
    setFirstTest(test)
    setIsAutoPlay(false)
    setView(nextView)
    window.scrollTo(0, 0)
  }

  function chooseShelf(nextShelf) {
    setShelf(nextShelf)
    setQuery('')
    setOrder([])
    setNowWord('')
    setIsSheetOpen(false)
  }

  // 홈에서 고른 DAY 로 간다. 이미 보던 DAY 면 보던 단어부터 이어진다
  function openDay(day, nextView = '외우기') {
    if (day !== shelf) chooseShelf(day)
    changeView(nextView)
  }

  function startQuiz(day) {
    setQuizDay(day)
    changeView('카드 퀴즈')
  }

  // 오늘 하루를 끝냈지만 더 하고 싶을 때: 마무리 화면을 걷고 다음 DAY 로 간다
  function startNextDay(day) {
    setDayEnd(null)
    openDay(day)
  }

  function listenToday() {
    openDay(today)
    setIsList(false)
    setIsAutoPlay(true)
  }

  function addWord(word) {
    setMyWords([word, ...myWords])
    chooseShelf(MY_SHELF) // 새 단어가 바로 보이게 내 단어를 펼친다
    setNewWord(word.word)
    setTimeout(() => setNewWord((now) => (now === word.word ? '' : now)), CARD_TIME)
  }

  // 카드가 접히는 효과가 끝난 뒤에 목록에서 뺀다. 움직임 줄이기 설정이면 바로 뺀다
  function deleteWord(word) {
    if (!window.confirm(`“${word}” 단어를 지울까요? 되돌릴 수 없어요.`)) return
    const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setLeaving((list) => [...list, word])
    const neighbor = foundWords[place + 1] ?? foundWords[place - 1] // 카드로 볼 때 이어서 볼 단어
    setTimeout(() => {
      if (!isList) setNowWord((now) => (now === word || now === '' ? (neighbor?.word ?? '') : now))
      setMyWords((list) => list.filter((item) => item.word !== word))
      const first = firstWords.find((item) => item.word === word)
      if (first) setDeleted((list) => [...list, word])
      if (!first?.day) updateWordFile({ remove: [word] })
      setKnown((list) => list.filter((item) => item !== word))
      setWrong((list) => without(list, word))
      setReviews((list) => without(list, word))
      setLeaving((list) => list.filter((item) => item !== word))
    }, isStill ? 0 : CARD_TIME)
  }

  function showMessage(nextScene) {
    setScene({ id: Date.now(), ...nextScene })
  }

  function encourage() {
    showMessage(sceneForCall(callCount))
    setCallCount(callCount + 1)
  }

  // 몰라요, 헷갈려요, 알아요 가운데 고른 답: 다음 복습 날을 정하고, 외운 단어 표시도 맞춘다
  function answerWord(item, answer) {
    setReviews({ ...reviews, [item.word]: nextReview(reviews[item.word], answer, getToday()) })
    if (answer !== 'know') {
      setKnown(known.filter((word) => word !== item.word))
    } else if (!known.includes(item.word)) {
      setKnown([...known, item.word])
    }
  }

  // 외우기에서 새로 외웠을 때의 칭찬. 카드로 볼 때는 단추를 자주 가리지 않게 다섯 개마다 나온다
  function praise(item) {
    if (known.includes(item.word)) return
    const nextKnown = [...known, item.word]
    const isAllKnown = (list) => list.every(({ word }) => nextKnown.includes(word))
    const isDayDone = item.day > 0 && isAllKnown(words.filter(({ day }) => day === item.day))
    const isAllDone = isAllKnown(words)
    if (!isList && !isDayDone && !isAllDone && nextKnown.length % 5 !== 0) return
    showMessage(sceneForKnown({ count: nextKnown.length, day: item.day, isDayDone, isAllDone }))
  }

  function studyWord(item, answer) {
    answerWord(item, answer)
    if (answer === 'know') praise(item)
  }

  function clearKnown() {
    if (window.confirm('외운 표시를 모두 지울까요? 단어는 그대로 남아요.')) {
      setKnown([])
    }
  }

  function forgetWrong(word) {
    setWrong(without(wrong, word))
  }

  // 시험이 끝나면: 틀린 단어는 횟수를 하나 늘리고, 맞힌 단어는 틀린 목록에서 뺀다
  function finishTest(test, result) {
    const nextWrong = { ...wrong }
    for (const word of result.wrong) nextWrong[word] = (nextWrong[word] ?? 0) + 1
    for (const word of result.right) delete nextWrong[word]
    setWrong(nextWrong)
    setWrongNotes({ ...wrongNotes, ...result.notes })
    // 복습 날도 다시 정한다. 틀린 단어는 내일 다시, 맞힌 단어는 복습 날이 됐을 때만 다음 칸으로
    const nextReviews = { ...reviews }
    for (const word of result.wrong) nextReviews[word] = nextReview(reviews[word], 'wrong', getToday())
    for (const word of result.right) {
      if (!reviews[word] || isDue(reviews[word], getToday())) nextReviews[word] = nextReview(reviews[word], 'know', getToday())
    }
    setReviews(nextReviews)
    const score = { right: result.right.length, total: result.right.length + result.wrong.length }
    setTests([{ date: Date.now(), name: test.name, ...score }, ...tests])
    // 그날 시험이면 최고 점수를 남긴다. 연습 시험(from 이 없음)은 남기지 않는다
    if (!test.from) return
    if (!(done[test.id]?.right > score.right)) setDone({ ...done, [test.id]: score })
    // 이 시험으로 그날 시험을 모두 끝냈으면 하루 마무리. 예전에 끝낸 DAY 를 다시 본 것은 빼고
    const isDayEnd = testsFor(studyDay).every((item) => item.id === test.id || done[item.id])
    if (isDayEnd && !isDone(studyDay)) setDayEnd({ day: studyDay, date: getToday() })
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

  const reviewButton = wrongWords.length > 0 && (
    <Button variant="outlined" className="chip" onClick={() => changeView('시험', practices[0])}>틀린 단어 {wrongWords.length}개 먼저 복습</Button>
  )

  // 머리말에 들어갈 블록들. 넓은 화면과 휴대폰에서 놓는 자리만 다르다
  const shelfKnown = shelfWords.filter((item) => known.includes(item.word)).length
  const picker = (
    <DayPicker
      shelf={shelf}
      onShelf={chooseShelf}
      myShelf={MY_SHELF}
      myCount={extraWords.length}
      hasWords={hasWords}
      isOpen={isOpen}
      isDone={isDone}
    />
  )
  const options = (
    <StudyOptions
      isReversed={isReversed}
      onReverse={() => {
        setIsReversed(!isReversed)
        setIsSheetOpen(false)
      }}
      onShuffle={() => {
        setOrder(shuffle(shelfWords.map((item) => item.word)))
        setNowWord('') // 섞은 뒤에는 첫 장부터
        setIsSheetOpen(false)
      }}
      onClearKnown={knownCount > 0 ? clearKnown : undefined}
      isList={isList}
      onToggleList={() => {
        setIsList(!isList)
        setQuery('')
        setIsSheetOpen(false)
      }}
    />
  )
  const menu = (
    <MenuButton
      view={view}
      notes={{
        홈: '오늘 단어 시작하기',
        외우기: `${shelfName}, 카드와 듣기`,
        시험: (homeTests.find((test) => !done[test.id]) ?? homeTests[0])?.name,
        오답노트: `틀린 단어 ${wrongWords.length}개`,
      }}
      onChangeView={changeView}
    />
  )
  const tools = (
    <StudyTools
      query={query}
      onQuery={setQuery}
      picker={picker}
      options={options}
      addForm={
        <AddWordForm words={words} onAdd={addWord}>
          <AddWordDialog words={words} onAdd={addWord} />
        </AddWordForm>
      }
      isList={isList}
      isPhone={isPhone}
    />
  )

  return (
    <main className={view === '홈' ? 'study-home' : undefined} data-list={isList} data-phone={isPhone} data-card={(view === '외우기' && !isList) || ['복습', '카드 퀴즈'].includes(view)}>
      {view === '홈' ? (
        <HomeHeader isPhone={isPhone} menu={menu} allKnown={knownCount} allWords={words.length} onChangeView={changeView} about={ABOUT} />
      ) : isPhone ? (
        <PhoneHeader view={view} title={shelfTitle} total={shelfWords.length} knownCount={shelfKnown} onEncourage={encourage} isSheetOpen={isSheetOpen} onSheet={setIsSheetOpen} sheet={<>{picker}{options}</>} menu={menu}>
          {tools}
        </PhoneHeader>
      ) : (
        <StudyHeader total={words.length} knownCount={knownCount} shelfName={shelf === MY_SHELF ? MY_SHELF : `${shelfName} 단어`} shelfTotal={shelfWords.length} shelfKnown={shelfKnown} view={view} onChangeView={changeView} onEncourage={encourage}>
          {view === '외우기' && tools}
        </StudyHeader>
      )}

      {view === '홈' && (
        endedDay ? (
          <DayEndView
            day={homeDay}
            topic={topicOf(homeDay)}
            total={homeWords.length}
            knownCount={homeKnown}
            tests={homeTests}
            done={done}
            isDone={isDone}
            isOpen={isOpen}
            doneDays={openDays.filter(isDone).length}
            allKnown={knownCount}
            wrongCount={wrongWords.length}
            nextDay={isOpen(endedDay + 1) ? endedDay + 1 : null}
            onNextDay={() => startNextDay(endedDay + 1)}
            onStudy={openDay}
            onReview={() => changeView('오답노트')}
            dueCount={dueWords.length}
            onDueReview={() => changeView('복습')}
          />
        ) : (
          <HomeView
            quizWords={remainingWords.length ? remainingWords : homeWords}
            choicesFrom={words}
            day={homeDay}
            topic={topicOf(homeDay)}
            isDone={isDone}
            total={homeWords.length}
            knownCount={homeKnown}
            wrongCount={wrongWords.length}
            isOpen={isOpen}
            topicOf={topicOf}
            onStudy={openDay}
            onChangeView={changeView}
            onListen={listenToday}
            onQuiz={startQuiz}
            isTestTime={isTestTime}
            dueCount={dueWords.length}
            nextReviews={nextReviews}
            onDueReview={() => changeView('복습')}
            onStart={() => changeView('오늘')}
          />
        )
      )}

      {view === '오늘' && (
        <TodayView
          day={homeDay}
          topic={topicOf(homeDay)}
          total={homeWords.length}
          knownCount={homeKnown}
          nextTest={isTestTime ? homeTests.find((test) => !done[test.id]) : undefined}
          isFinished={isDone(homeDay)}
          onStudy={openDay}
          onListen={listenToday}
          onTest={() => openDay(homeDay, '시험')}
        />
      )}

      {view === '복습' && (
        <ReviewView
          words={dueWords}
          reviews={reviews}
          onAnswer={answerWord}
          onHome={() => changeView('홈')}
          onStudy={() => openDay(today)}
        />
      )}

      {view === '카드 퀴즈' && (
        <QuizView
          title={`DAY ${quizDay} 카드 퀴즈`}
          words={words.filter((item) => item.day === quizDay)}
          onAnswer={answerWord}
          onHome={() => changeView('홈')}
        />
      )}

      {view === '외우기' && (
        <>
          {/* 화면 읽어 주는 프로그램에게 지금 몇 개가 보이는지 알려 준다 */}
          <p className="sr-only" role="status">단어 {foundWords.length}개</p>
          {!isList && foundWords.length > 0 && (
            <FocusCard
              title={shelfTitle}
              words={foundWords}
              place={place}
              onMove={(next) => setNowWord(foundWords[next].word)}
              known={known}
              isReversed={isReversed}
              newWord={newWord}
              leaving={leaving}
              reviews={reviews}
              onAnswer={studyWord}
              onDelete={deleteWord}
              onSaveRecording={keepRecording}
              isAutoPlay={isAutoPlay}
              onTest={shelf === MY_SHELF ? undefined : () => changeView('시험')}
            >
              {reviewButton}
            </FocusCard>
          )}
          {isList && !search && (
            <div className="nudge">
              <h2>{shelfTitle}</h2>
              {reviewButton}
            </div>
          )}
          {isList && <ul className="pages">
            {/* 목록(words)에서 고른 단어마다 카드를 한 장씩 찍어 낸다 */}
            {/* 방향을 바꾸면 key 도 바뀌어 모두 다시 덮인다 */}
            {foundWords.map((item) => (
              <WordCard
                key={`${isReversed}-${item.word}`}
                item={item}
                isReversed={isReversed}
                isKnown={known.includes(item.word)}
                onToggleKnown={() => studyWord(item, known.includes(item.word) ? 'unsure' : 'know')}
                isNew={item.word === newWord}
                isLeaving={leaving.includes(item.word)}
                onDelete={() => deleteWord(item.word)}
                onSaveRecording={keepRecording}
              />
            ))}
          </ul>}
          {foundWords.length === 0 && (
            <p className="empty">맞는 단어가 없어요. 다른 글자로 검색하거나 단어를 추가해 보세요.</p>
          )}
          {!search && shelf !== MY_SHELF && (
            <div className="nudge">
              <p>{shelfName} 단어를 다 봤다면 시험을 볼 차례예요.</p>
              <Button onClick={() => changeView('시험')}>{shelfName} 시험 보러 가기</Button>
            </div>
          )}
        </>
      )}

      {view === '시험' && (
        <TestView
          day={studyDay}
          dayTests={testsFor(studyDay)}
          practices={practices}
          firstTest={firstTest}
          allWords={words}
          tests={tests}
          done={done}
          onFinish={finishTest}
          nextDay={isOpen(studyDay + 1) ? studyDay + 1 : null}
          onNextDay={() => startNextDay(studyDay + 1)}
          onDayEnd={endedDay === studyDay ? () => changeView('홈') : undefined}
          onReview={() => changeView('오답노트')}
          onQuiz={() => startQuiz(studyDay)}
        />
      )}

      {view === '오답노트' && (
        <WrongNoteView
          words={words}
          wrong={wrong}
          notes={wrongNotes}
          recordings={recordings}
          onForgetWrong={forgetWrong}
          onRetest={() => changeView('시험', practices[0])}
          onSaveRecording={keepRecording}
          onDeleteRecording={deleteRecording}
        />
      )}

      {view !== '홈' && <footer className="about">{ABOUT}</footer>}

      {isPhone && <TabBar view={view} onChangeView={changeView} />}
      <CatStage scene={scene} onEnd={clearScene} />
    </main>
  )
}

export default App
