import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/hahmlet' // 제목과 영어 단어
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css' // 나머지 글씨
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// 앱으로 설치하고 인터넷 없이도 열 수 있게 도와주는 파일(sw.js)을 켠다. 개발 중에는 켜지 않는다
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {})
}
