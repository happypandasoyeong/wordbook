import { useEffect, useEffectEvent, useState } from 'react'
import { say, stopSpeaking } from './speech.js'

const READ_COUNT = 3 // 영어를 읽어 주는 횟수
const REST_TIME = 500 // 한 번 읽고 쉬는 시간(1000 = 1초)
const THINK_TIME = 1500 // 답을 말하기 전에 떠올릴 시간

const wait = (time) => new Promise((resolve) => setTimeout(resolve, time))

// '~을 우러러보다'에서 소리 내어 읽지 않을 '~을'을 뺀다
const toSpoken = (text) => text.replace(/~\S*\s*/g, '')

// 단어 하나를 읽는 대본. isAnswer 가 true 인 줄부터 카드의 답이 열린다
function makeScript(item, isReversed) {
  const english = Array.from({ length: READ_COUNT }, (_, i) => ({ text: item.word, lang: 'en-US', label: `영어 ${i + 1}번째` }))
  const meaning = [{ text: toSpoken(item.meaning), lang: 'ko-KR', label: '뜻' }]
  const [question, answer] = isReversed ? [meaning, english] : [english, meaning]
  const similar = (item.similar ?? []).map((text) => ({ text, lang: 'en-US', label: '비슷한 단어' }))
  const phrase = item.phrase
    ? [
        { text: item.phrase, lang: 'en-US', label: '비슷한 표현' },
        { text: toSpoken(item.phraseMeaning), lang: 'ko-KR', label: '비슷한 표현의 뜻' },
      ]
    : []
  return [
    ...question.map((line, i) => ({ ...line, isAnswer: false, rest: i === question.length - 1 ? THINK_TIME : REST_TIME })),
    ...[...answer, ...similar, ...phrase].map((line) => ({ ...line, isAnswer: true, rest: REST_TIME })),
  ]
}

// 나만의 부품(커스텀 훅): 단어를 소리로 읽어 주고, 다 읽으면 onNext 로 다음 단어를 부탁한다
export function useListening(item, isReversed, isAutoPlay, onNext) {
  const [isPlaying, setIsPlaying] = useState(isAutoPlay)
  const [line, setLine] = useState(null) // 지금 읽는 줄
  const [round, setRound] = useState(0) // 읽은 단어 수. 단어가 하나뿐이어도 다시 읽게 해 준다
  const goNext = useEffectEvent(onNext)

  useEffect(() => {
    if (!isPlaying) return
    let isHere = true

    async function read() {
      for (const next of makeScript(item, isReversed)) {
        setLine({ ...next, word: item.word })
        await say(next.text, next.lang)
        if (!isHere) return
        await wait(next.rest)
        if (!isHere) return
      }
      goNext()
      setRound((count) => count + 1)
    }
    read()

    // 멈추거나 다른 단어로 넘어가면 읽던 것을 그친다
    return () => {
      isHere = false
      stopSpeaking()
    }
  }, [isPlaying, item, isReversed, round])

  // 듣는 동안에는 화면이 저절로 꺼지지 않게 한다. 화면이 꺼지면 소리도 멈추는 휴대폰이 많다
  useEffect(() => {
    if (!isPlaying || !('wakeLock' in navigator)) return
    let isHere = true
    let lock = null
    async function keepAwake() {
      if (document.visibilityState !== 'visible') return
      try {
        const newLock = await navigator.wakeLock.request('screen')
        if (isHere) lock = newLock
        else newLock.release()
      } catch {
        // 배터리 절약 중이면 거절될 수 있다. 그래도 읽기는 계속한다
      }
    }
    keepAwake()
    document.addEventListener('visibilitychange', keepAwake)
    return () => {
      isHere = false
      document.removeEventListener('visibilitychange', keepAwake)
      lock?.release()
    }
  }, [isPlaying])

  // 단어가 막 바뀐 순간에는 앞 단어의 줄이 남아 있으므로 쓰지 않는다
  return { isPlaying, setIsPlaying, line: isPlaying && line?.word === item.word ? line : null }
}
