import { ChevronDown } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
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
        <button type="button" className="encourage-button" aria-label="지피의 응원 보기" onClick={onEncourage}>
          <Danbi pose="read" />
        </button>
        <Dialog open={isSheetOpen} onOpenChange={onSheet}>
          <DialogTrigger className="day-button">
            <span>{title}</span> <ChevronDown aria-hidden="true" />
          </DialogTrigger>
          <DialogContent className="day-sheet top-auto bottom-0 left-0 max-h-[88dvh] w-full max-w-none translate-x-0 translate-y-0 gap-4 overflow-y-auto overscroll-contain rounded-t-2xl rounded-b-none p-5 sm:max-w-none">
            <DialogHeader className="text-left">
              <DialogTitle className="text-xl font-bold">DAY 고르기</DialogTitle>
              <DialogDescription className="sr-only">공부할 DAY와 외우는 방법을 고르세요.</DialogDescription>
            </DialogHeader>
            {sheet}
          </DialogContent>
        </Dialog>
        <p className="phone-count" aria-label={`외운 단어 ${total}개 중 ${knownCount}개`}>{knownCount} / {total}</p>
        {menu}
      </div>
      <div className="track" aria-hidden="true">
        <div className="fill" style={{ transform: `scaleX(${total ? knownCount / total : 0})` }} />
      </div>
      {children}
    </header>
  )
}

export default PhoneHeader
