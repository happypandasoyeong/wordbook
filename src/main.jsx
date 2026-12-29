import { StrictMode } from 'react'
import GlobalStyles from '@mui/material/GlobalStyles'
import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/hahmlet' // 제목과 영어 단어
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css' // 나머지 글씨
import './index.css'
import App from './App.jsx'
import { theme } from './theme.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* enableCssLayer: MUI 의 모양보다 우리가 쓴 index.css 가 늘 이기게 한다 */}
    <StyledEngineProvider enableCssLayer>
      {/* 겹치는 순서: 뒤에 있을수록 이긴다. 가장 먼저 적혀야 해서 여기에 둔다 */}
      <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
      {/* 낮/밤 고른 것은 gtelp-mode 상자에 저장된다. 처음에는 기기 설정을 따른다 */}
      <ThemeProvider theme={theme} defaultMode="system" modeStorageKey="gtelp-mode" noSsr disableTransitionOnChange>
        <App />
      </ThemeProvider>
    </StyledEngineProvider>
  </StrictMode>,
)

// 앱으로 설치하고 인터넷 없이도 열 수 있게 도와주는 파일(sw.js)을 켠다. 개발 중에는 켜지 않는다
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {})
}
