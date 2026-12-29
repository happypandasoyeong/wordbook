import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import LinearProgress from '@mui/material/LinearProgress'
import { ChevronDown } from 'lucide-react'
import CloseButton from './CloseButton.jsx'
import { Danbi } from './Danbi.jsx'

// 블록(컴포넌트): 휴대폰 화면의 얇은 머리말. 가운데 단추를 누르면 아래에서 DAY 고르는 창이 열린다
// 스티커(props): title 지금 DAY 이름, total 과 knownCount 는 지금 DAY 의 단어 수와 외운 수, onEncourage 응원 문구를 보여 주는 함수
//               isSheetOpen, onSheet 는 창이 열렸는지와 열고 닫는 함수, sheet 는 창 안에 넣을 블록들
//               menu 는 햄버거 단추
//               children 은 머리말 아래쪽에 끼워 넣을 블록들 (목록으로 볼 때 검색과 단어 추가)
function PhoneHeader({ view, title, total, knownCount, onEncourage, isSheetOpen, onSheet, sheet, menu, children }) {
  if (view !== '외우기') {
    return (
      <header className="intro phone-header">
        <div className="phone-row"><h1>지텔프 단어장</h1>{menu}</div>
      </header>
    )
  }

  return (
    <header className="intro phone-header">
      <h1 className="sr-only">지텔프 단어장</h1>
      <div className="phone-row">
        <IconButton className="encourage-button" aria-label="지피의 응원 보기" onClick={onEncourage}>
          <Danbi pose="read" />
        </IconButton>
        <Button variant="text" color="inherit" className="day-button" aria-expanded={isSheetOpen} onClick={() => onSheet(true)}>
          <span>{title}</span> <ChevronDown aria-hidden="true" />
        </Button>
        <Drawer anchor="bottom" open={isSheetOpen} onClose={() => onSheet(false)} slotProps={{ paper: { className: 'day-sheet', 'aria-labelledby': 'sheet-title' } }}>
          <h2 id="sheet-title">DAY 고르기</h2>
          <CloseButton onClick={() => onSheet(false)} />
          {sheet}
        </Drawer>
        <p className="phone-count" aria-label={`외운 단어 ${total}개 중 ${knownCount}개`}>{knownCount} / {total}</p>
        {menu}
      </div>
      <LinearProgress aria-hidden="true" value={total ? (knownCount / total) * 100 : 0} />
      {children}
    </header>
  )
}

export default PhoneHeader
