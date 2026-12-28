import { useState } from 'react'
import { Menu } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { MENUS, isNow } from './menus.js'

// 블록(컴포넌트): 휴대폰의 햄버거 단추(☰). 누르면 오른쪽에서 줄 메뉴가 열린다. 이름은 아래 메뉴와 같다
// 스티커(props): view 지금 화면, notes 는 메뉴마다 덧붙일 짧은 설명. 예: { 시험: 'DAY 1 매일 시험' }
//               onChangeView 는 화면을 바꾸는 함수
function MenuButton({ view, notes, onChangeView }) {
  const [isOpen, setIsOpen] = useState(false) // 스위치(useState): 메뉴가 열렸는지

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger className="menu-button" aria-label="메뉴 열기">
        <Menu aria-hidden="true" />
      </DialogTrigger>
      <DialogContent className="menu-drawer top-0 right-0 left-auto block h-dvh w-[min(300px,84vw)] max-w-none translate-x-0 translate-y-0 overflow-y-auto overscroll-contain rounded-none p-0 sm:max-w-none">
        <DialogTitle className="px-5 pt-5 pb-3 text-xl font-bold">메뉴</DialogTitle>
        <DialogDescription className="sr-only">갈 곳을 고르세요.</DialogDescription>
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
      </DialogContent>
    </Dialog>
  )
}

export default MenuButton
