// 마이크와 관련된 일: 마이크 고르기, 소리 크기 재기, 녹음을 크고 또렷한 파일로 바꾸기

const BOX_NAME = 'wordbook-mic'
const COMPUTER_SOUND = /스테레오 믹스|stereo mix|what u hear|loopback/i // 목소리가 아니라 컴퓨터 소리를 녹음하는 장치
const SILENCE = 0.01 // 가장 큰 소리가 이보다 작으면 소리가 없는 것으로 본다
const SAMPLE_RATE = 24000

export function loadMicId() {
  try {
    return localStorage.getItem(BOX_NAME) ?? ''
  } catch {
    return ''
  }
}

export function saveMicId(id) {
  try {
    localStorage.setItem(BOX_NAME, id)
  } catch {
    // 저장을 못 쓰는 브라우저라면 이번에만 쓴다
  }
}

// 고를 수 있는 마이크 목록. 마이크를 한 번 허용한 뒤에야 이름이 보인다
export async function listMics() {
  const devices = await navigator.mediaDevices.enumerateDevices()
  return devices
    .filter((device) => device.kind === 'audioinput' && device.label)
    .filter((device) => !['default', 'communications'].includes(device.deviceId))
    .map((device) => ({ id: device.deviceId, name: device.label }))
}

function askForMic(id) {
  const audio = { echoCancellation: false, noiseSuppression: true, autoGainControl: true }
  if (id) audio.deviceId = { exact: id }
  return navigator.mediaDevices.getUserMedia({ audio })
}

export async function openMic(id) {
  if (id) {
    try {
      return await askForMic(id)
    } catch (error) {
      if (error.name !== 'OverconstrainedError' && error.name !== 'NotFoundError') throw error
      // 골라 둔 마이크가 뽑혀 있으면 아래에서 기본 마이크를 쓴다
    }
  }
  const mic = await askForMic('')
  if (!COMPUTER_SOUND.test(mic.getAudioTracks()[0].label)) return mic

  // 기본 장치가 컴퓨터 소리를 녹음하는 장치라면 진짜 마이크로 바꾼다
  const realMic = (await listMics()).find((item) => !COMPUTER_SOUND.test(item.name))
  if (!realMic) return mic
  mic.getTracks().forEach((track) => track.stop())
  return askForMic(realMic.id)
}

// 지금 들어오는 소리의 크기(0~1)를 0.1초마다 알려 준다. 돌려주는 함수를 부르면 멈춘다
export function watchLevel(mic, onLevel) {
  const context = new AudioContext()
  const analyser = context.createAnalyser()
  const samples = new Float32Array(analyser.fftSize)
  context.createMediaStreamSource(mic).connect(analyser)
  const timer = setInterval(() => {
    analyser.getFloatTimeDomainData(samples)
    onLevel(Math.min(1, samples.reduce((loudest, value) => Math.max(loudest, Math.abs(value)), 0)))
  }, 100)
  return () => {
    clearInterval(timer)
    context.close()
  }
}

// 숫자로 된 소리를 WAV 파일로 만든다. WAV 는 거의 모든 기기에서 재생된다
function toWav(samples) {
  const view = new DataView(new ArrayBuffer(44 + samples.length * 2))
  const write = (at, text) => [...text].forEach((letter, i) => view.setUint8(at + i, letter.charCodeAt(0)))
  write(0, 'RIFF')
  view.setUint32(4, 36 + samples.length * 2, true)
  write(8, 'WAVEfmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, SAMPLE_RATE, true)
  view.setUint32(28, SAMPLE_RATE * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  write(36, 'data')
  view.setUint32(40, samples.length * 2, true)
  samples.forEach((value, i) => view.setInt16(44 + i * 2, value * 32767, true))
  return new Blob([view], { type: 'audio/wav' })
}

// 녹음을 손본다: 작은 소리는 크게 키우고, 소리가 없었다면 isSilent 로 알려 준다
export async function polishRecording(blob) {
  try {
    const reader = new OfflineAudioContext(1, 1, SAMPLE_RATE)
    const sound = await reader.decodeAudioData(await blob.arrayBuffer())
    const mixer = new OfflineAudioContext(1, sound.length, SAMPLE_RATE) // 한 줄(모노)로 합친다
    const source = mixer.createBufferSource()
    source.buffer = sound
    source.connect(mixer.destination)
    source.start()
    const samples = (await mixer.startRendering()).getChannelData(0)

    const loudest = samples.reduce((max, value) => Math.max(max, Math.abs(value)), 0)
    if (loudest < SILENCE) return { blob, isSilent: true }
    const boost = Math.min(0.9 / loudest, 30)
    return { blob: toWav(samples.map((value) => value * boost)), isSilent: false }
  } catch {
    return { blob, isSilent: false } // 손볼 수 없으면 원래 녹음을 그대로 쓴다
  }
}
