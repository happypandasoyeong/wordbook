import { BookX, ClipboardCheck, House, WalletCards } from 'lucide-react'

// 앱의 메뉴. 위쪽 메뉴, 아래 메뉴, 햄버거 메뉴(☰)가 모두 이 목록을 함께 써서 이름과 순서가 늘 같다
export const MENUS = [
  { name: '홈', Icon: House },
  { name: '외우기', Icon: WalletCards },
  { name: '시험', Icon: ClipboardCheck },
  { name: '오답노트', Icon: BookX },
]

// '오늘', '복습', '카드 퀴즈' 화면은 홈에서 이어지는 화면이라 홈이 켜진 것으로 보여 준다
export const isNow = (name, view) => name === (['오늘', '복습', '카드 퀴즈'].includes(view) ? '홈' : view)
