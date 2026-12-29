import IconButton from '@mui/material/IconButton'
import { X } from 'lucide-react'

// 블록(컴포넌트): 창이나 퀴즈를 닫는 X 단추
function CloseButton({ label = '닫기', onClick, className = 'close-button' }) {
  return (
    <IconButton className={className} aria-label={label} onClick={onClick}>
      <X size={20} aria-hidden="true" />
    </IconButton>
  )
}

export default CloseButton
