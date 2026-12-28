// 녹음 상자 (IndexedDB): 녹음 파일처럼 큰 것을 넣는 상자. 이 컴퓨터 밖으로 나가지 않는다.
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
