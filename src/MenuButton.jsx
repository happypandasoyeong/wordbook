import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import { useState } from 'react'
import { Menu } from 'lucide-react'
import CloseButton from './CloseButton.jsx'
import ModeSwitch from './ModeSwitch.jsx'
import { MENUS, isNow } from './menus.js'

// 블록(컴포넌트): 휴대폰의 햄버거 단추(☰). 누르면 오른쪽에서 줄 메뉴가 열린다. 이름은 아래 메뉴와 같다
// 스티커(props): view 지금 화면, notes 는 메뉴마다 덧붙일 짧은 설명. 예: { 시험: 'DAY 1 매일 시험' }
//               onChangeView 는 화면을 바꾸는 함수
function MenuButton({ view, notes, onChangeView }) {
  const [isOpen, setIsOpen] = useState(false) // 스위치(useState): 메뉴가 열렸는지

  return (
    <>
      <IconButton className="menu-button" aria-label="메뉴 열기" aria-expanded={isOpen} onClick={() => setIsOpen(true)}>
        <Menu aria-hidden="true" />
      </IconButton>
      <Drawer anchor="right" open={isOpen} onClose={() => setIsOpen(false)} slotProps={{ paper: { className: 'menu-drawer', 'aria-labelledby': 'menu-title' } }}>
        <h2 id="menu-title">메뉴</h2>
        <CloseButton onClick={() => setIsOpen(false)} />
        <nav aria-label="전체 메뉴">
          {MENUS.map(({ name, Icon }) => (
            <button
              key={name}
              type="button"
              aria-pressed={isNow(name, view)}
              onClick={() => {
                setIsOpen(false)
                onChangeView(name)
              }}
            >
              <Icon aria-hidden="true" />
              <b>{name}</b>
              <span>{notes[name]}</span>
            </button>
          ))}
        </nav>
        <ModeSwitch />
      </Drawer>
    </>
  )
}

export default MenuButton
