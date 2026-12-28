// 저장 상자 1 (localStorage): 글자로 된 기록을 이 브라우저에 넣고 꺼낸다.
const BOX_NAME = 'wordbook'

export function loadSaved() {
  let saved = null
  try {
    saved = JSON.parse(localStorage.getItem(BOX_NAME))
  } catch {
    // 저장을 못 쓰는 브라우저라면 빈 상자로 시작한다
  }
  return {
    myWords: saved?.myWords ?? [], // 직접 추가한 단어
    known: saved?.known ?? [], // 외운 단어
    wrong: saved?.wrong ?? {}, // 틀린 단어와 틀린 횟수. 예: { assume: 2 }
    tests: saved?.tests ?? [], // 시험 기록
    today: saved?.today ?? { date: '', words: [] }, // 오늘 외운 단어
  }
}

export function save(data) {
  try {
    localStorage.setItem(BOX_NAME, JSON.stringify(data))
  } catch {
    // 저장을 못 쓰는 브라우저에서도 단어장은 계속 쓸 수 있게 그냥 넘어간다
  }
}

// 저장 상자 2 (IndexedDB): 녹음 파일처럼 큰 것을 넣는 상자. 이 컴퓨터 밖으로 나가지 않는다.
function openBox() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('wordbook-recordings', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('recordings', { keyPath: 'id' })
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function withBox(mode, work) {
  const box = await openBox()
  try {
    return await new Promise((resolve, reject) => {
      const job = box.transaction('recordings', mode)
      const request = work(job.objectStore('recordings'))
      job.oncomplete = () => resolve(request.result)
      job.onerror = () => reject(job.error)
      job.onabort = () => reject(job.error)
    })
  } finally {
    box.close()
  }
}

export const loadRecordings = () => withBox('readonly', (store) => store.getAll())
export const saveRecording = (recording) => withBox('readwrite', (store) => store.put(recording))
export const removeRecording = (id) => withBox('readwrite', (store) => store.delete(id))
