import { readFileSync, writeFileSync } from 'node:fs'

const FILE = new URL('./src/words.json', import.meta.url)
const textOf = (value) => (typeof value === 'string' ? value.trim() : '')
const nameOf = (item) => textOf(item?.word).toLowerCase()

// 직접 추가한 단어를 words.json 에 더하고, 지운 단어는 뺀다. DAY 가 있는 기본 단어는 건드리지 않는다
function updateFile({ add = [], remove = [] }) {
  const before = JSON.parse(readFileSync(FILE, 'utf8'))
  const gone = remove.map((word) => textOf(word).toLowerCase())
  const words = before.filter((item) => item.day || !gone.includes(nameOf(item)))
  for (const item of add) {
    const [word, meaning, example, translation] = [item?.word, item?.meaning, item?.example, item?.translation].map(textOf)
    if (!word || !meaning || words.some((old) => nameOf(old) === word.toLowerCase())) continue
    words.push({ word, meaning, ...(example && { example }), ...(translation && { translation }) })
  }
  if (JSON.stringify(words) === JSON.stringify(before)) return // 달라진 것이 없으면 쓰지 않는다
  writeFileSync(FILE, `[\n${words.map((item) => `  ${JSON.stringify(item)}`).join(',\n')}\n]\n`) // 한 줄에 단어 하나씩
}

// 개발 서버(npm run dev)에만 붙는 도우미. 인터넷에 올린 단어장에는 들어가지 않는다
export default function saveWords() {
  return {
    name: 'save-words',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/save-words', (request, response) => {
        // 이 단어장 화면에서 보낸 것만 받는다
        const isOurs = request.headers['sec-fetch-site'] === 'same-origin' && request.headers['content-type'] === 'application/json'
        if (request.method !== 'POST' || !isOurs) {
          response.writeHead(403).end()
          return
        }
        const parts = []
        request.on('data', (part) => parts.push(part))
        request.on('end', () => {
          try {
            updateFile(JSON.parse(Buffer.concat(parts).toString('utf8')))
            response.writeHead(204).end()
          } catch (error) {
            server.config.logger.error(`words.json 에 저장하지 못했어요: ${error.message}`)
            response.writeHead(500).end()
          }
        })
      })
    },
  }
}
