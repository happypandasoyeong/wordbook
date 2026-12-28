// 서비스 워커: 한 번 연 단어장을 저장해 두었다가, 인터넷이 없을 때 꺼내 보여 준다
const BOX = 'wordbook-v1'

// 설치할 때: 첫 화면과 그 화면이 쓰는 파일을 미리 저장한다
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const box = await caches.open(BOX)
      const page = await fetch('./', { cache: 'reload' })
      const html = await page.clone().text()
      await box.put('./', page)
      const files = [...html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)].map((found) => found[1])
      await box.addAll(files)
      await self.skipWaiting()
    })(),
  )
})

self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return

  // 화면: 인터넷에서 새것을 먼저 받고, 안 되면 저장해 둔 것을 쓴다
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(async (page) => {
          if (page.ok) await (await caches.open(BOX)).put('./', page.clone())
          return page
        })
        .catch(() => caches.match('./')),
    )
    return
  }

  // 나머지 파일: 저장해 둔 것이 있으면 쓰고, 없으면 받아서 저장한다
  event.respondWith(
    caches.match(request).then(
      (saved) =>
        saved ??
        fetch(request).then(async (file) => {
          if (file.ok) await (await caches.open(BOX)).put(request, file.clone())
          return file
        }),
    ),
  )
})
