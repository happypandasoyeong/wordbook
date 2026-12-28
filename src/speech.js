import { openMic, polishRecording, watchLevel } from './mic.js'

// 소리와 관련된 일: 읽어 주기, 녹음하기, 알아듣기, 점수 매기기

const LONGEST_RECORDING = 15000 // 녹음은 최대 15초
const Recognition = window.SpeechRecognition ?? window.webkitSpeechRecognition

export const canSpeak = 'speechSynthesis' in window
export const canGrade = Boolean(Recognition)

// 브라우저에 들어 있는 목소리로 영어를 읽어 준다
export function speak(text) {
  const voice = new SpeechSynthesisUtterance(text)
  voice.lang = 'en-US'
  voice.rate = 0.9
  speechSynthesis.cancel() // 앞에서 읽던 것이 있으면 멈춘다
  speechSynthesis.speak(voice)
}

// 글 하나를 끝까지 읽고 나면 알려 준다(Promise). lang 은 'en-US' 또는 'ko-KR'
export function say(text, lang) {
  return new Promise((resolve) => {
    const voice = new SpeechSynthesisUtterance(text)
    // 끝났다는 신호를 안 보내는 브라우저도 있어서, 너무 오래 걸리면 끝난 것으로 친다
    const timer = setTimeout(finish, 3000 + text.length * 250)
    function finish() {
      clearTimeout(timer)
      voice.onend = null
      voice.onerror = null
      resolve()
    }
    voice.lang = lang
    voice.rate = lang === 'en-US' ? 0.85 : 1
    voice.onend = finish
    voice.onerror = finish
    speechSynthesis.speak(voice)
  })
}

// 한국어 목소리가 있는지. 목소리 목록을 아직 못 받았으면 있다고 본다
export function hasKoreanVoice() {
  const voices = speechSynthesis.getVoices()
  return voices.length === 0 || voices.some((voice) => voice.lang.startsWith('ko'))
}

export function stopSpeaking() {
  if (canSpeak) speechSynthesis.cancel()
}

// 알아듣기: 브라우저의 음성 인식을 켠다. 끝나면 { heard, failed } 를 돌려준다
function startListening(track) {
  const listener = new Recognition()
  const heard = [] // 말 한 덩어리마다 [가장 그럴듯한 글자, 다음 후보, ...]
  let failed = false
  listener.lang = 'en-US'
  listener.continuous = true
  listener.maxAlternatives = 5

  const finished = new Promise((resolve) => {
    listener.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) heard.push([...event.results[i]].map((item) => item.transcript))
      }
    }
    listener.onerror = (event) => {
      if (event.error !== 'no-speech') failed = true
    }
    listener.onend = () => resolve({ heard, failed })
  })
  // 마이크를 직접 골랐다면 같은 마이크로 알아듣게 한다
  if (track) listener.start(track)
  else listener.start()
  return { finished, stop: () => listener.stop(), cancel: () => listener.abort() }
}

// 녹음하기: 마이크를 켜고 녹음을 시작한다. isGrading 이면 알아듣기도 함께 켠다
// micId 는 고른 마이크, onLevel 은 들어오는 소리 크기를 알려 줄 함수
export async function startRecording({ isGrading, micId, onLevel }) {
  const mic = await openMic(micId)
  const stopLevel = watchLevel(mic, onLevel)
  const recorder = new MediaRecorder(mic)
  const pieces = []

  let listening = null
  if (isGrading && canGrade) {
    try {
      listening = startListening(micId ? mic.getAudioTracks()[0] : undefined)
    } catch {
      listening = null // 알아듣기를 못 켜도 녹음은 계속한다
    }
  }

  const recorded = new Promise((resolve) => {
    recorder.ondataavailable = (event) => pieces.push(event.data)
    recorder.onstop = () => {
      stopLevel()
      mic.getTracks().forEach((track) => track.stop()) // 마이크를 끈다
      resolve(new Blob(pieces, { type: recorder.mimeType }))
    }
  })

  function stop() {
    clearTimeout(timer)
    if (recorder.state !== 'inactive') recorder.stop()
    listening?.stop()
  }
  const timer = setTimeout(stop, LONGEST_RECORDING)
  recorder.start()

  // 녹음이 끝난 뒤 알아듣기 결과는 5초까지만 기다린다
  const finished = recorded.then(async (blob) => {
    const tooLate = new Promise((resolve) => setTimeout(() => resolve({ heard: [], failed: true }), 5000))
    const result = listening ? await Promise.race([listening.finished, tooLate]) : { heard: [], failed: false }
    return { ...(await polishRecording(blob)), ...result }
  })

  function cancel() {
    stop()
    listening?.cancel()
  }
  return { stop, cancel, finished }
}

function toWords(text) {
  return text.toLowerCase().replace(/[’]/g, "'").match(/[a-z0-9']+/g) ?? []
}

// 두 낱말이 몇 글자나 다른지 센다 (편집 거리)
function countDifferences(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
    row = next
  }
  return row[b.length]
}

// 목표 문장의 낱말 가운데 순서대로 들린 것을 찾는다 (가장 긴 공통 순서)
function findSpokenWords(target, spoken) {
  const table = Array.from({ length: target.length + 1 }, () => Array(spoken.length + 1).fill(0))
  for (let i = target.length - 1; i >= 0; i--) {
    for (let j = spoken.length - 1; j >= 0; j--) {
      table[i][j] = target[i] === spoken[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1])
    }
  }
  const matched = target.map(() => false)
  let i = 0
  let j = 0
  while (i < target.length && j < spoken.length) {
    if (target[i] === spoken[j]) {
      matched[i] = true
      i++
      j++
    } else if (table[i + 1][j] >= table[i][j + 1]) i++
    else j++
  }
  return matched
}

// 점수 매기기: 브라우저가 알아들은 글자가 목표와 얼마나 같은지 0~100점으로 바꾼다
// 돌려주는 값: score 점수, heardText 들린 글자, missed 못 알아들은 낱말들
export function gradeSpeech(targetText, heard) {
  const heardText = heard.map((choices) => choices[0].trim()).join(' ')
  const target = toWords(targetText)
  if (heard.length === 0 || target.length === 0) return { score: null, heardText: '', missed: [] }

  // 낱말 하나: 후보 가운데 가장 비슷한 것으로 매긴다
  if (target.length === 1) {
    const spoken = heard.flat().flatMap(toWords)
    const best = Math.max(
      0,
      ...spoken.map((word) => 1 - countDifferences(target[0], word) / Math.max(target[0].length, word.length)),
    )
    return { score: Math.round(best * 100), heardText, missed: best === 1 ? [] : target }
  }

  // 문장: 들린 낱말의 비율로 매긴다
  const matched = findSpokenWords(target, toWords(heardText))
  return {
    score: Math.round((matched.filter(Boolean).length / target.length) * 100),
    heardText,
    missed: target.filter((_, i) => !matched[i]),
  }
}
