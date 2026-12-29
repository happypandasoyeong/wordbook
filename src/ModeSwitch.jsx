import Switch from '@mui/material/Switch'
import { useColorScheme } from '@mui/material/styles'
import { Moon, Sun } from 'lucide-react'

// 블록(컴포넌트): 낮/밤 스위치. 처음에는 기기 설정을 따르고, 한 번 고르면 이 브라우저가 기억한다
function ModeSwitch() {
  const { mode, systemMode, setMode } = useColorScheme()
  const isNight = (mode === 'system' ? systemMode : mode) === 'dark'
  const Icon = isNight ? Moon : Sun

  return (
    <label className="mode-switch">
      <Icon aria-hidden="true" />
      <span>밤 화면</span>
      <Switch size="small" checked={isNight} onChange={(event) => setMode(event.target.checked ? 'dark' : 'light')} />
    </label>
  )
}

export default ModeSwitch
