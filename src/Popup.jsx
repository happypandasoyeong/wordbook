import Dialog from '@mui/material/Dialog'
import { useId } from 'react'
import CloseButton from './CloseButton.jsx'

// 블록(컴포넌트): 화면 가운데에 뜨는 창. 제목, 설명, 닫기 단추가 늘 같은 자리에 있다
// 스티커(props): isOpen 열렸는지, onClose 닫으라고 알리는 함수, title 제목, description 설명
//               picture 는 제목 왼쪽 그림, className 은 모양 이름, children 은 창 안에 넣을 것들
function Popup({ isOpen, onClose, title, description, picture, className = '', children }) {
  const id = useId()
  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-text`}
      slotProps={{ paper: { className: `popup ${className}` } }}
    >
      <div className="popup-top">
        {picture}
        <div>
          <h2 id={`${id}-title`}>{title}</h2>
          <p id={`${id}-text`}>{description}</p>
        </div>
      </div>
      {children}
      <CloseButton onClick={onClose} />
    </Dialog>
  )
}

export default Popup
