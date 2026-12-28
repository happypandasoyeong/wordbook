import { MENUS, isNow } from './menus.js'

// 블록(컴포넌트): 휴대폰 화면 맨 아래의 메뉴
// 스티커(props): view 지금 화면, onChangeView 화면을 바꾸는 함수
function TabBar({ view, onChangeView }) {
  return (
    <nav className="tab-bar" aria-label="화면 고르기">
      {MENUS.map(({ name, Icon }) => (
        <button key={name} type="button" aria-pressed={isNow(name, view)} onClick={() => onChangeView(name)}>
          <Icon aria-hidden="true" /> {name}
        </button>
      ))}
    </nav>
  )
}

export default TabBar
