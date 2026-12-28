import { useEffect, useRef } from 'react'

// 블록(컴포넌트): 녹음 다시 듣기
// 스티커(props): blob 은 녹음 파일, label 은 무엇을 녹음했는지
function RecordingPlayer({ blob, label }) {
  const player = useRef(null)

  // 녹음 파일에 임시 주소를 붙여 재생기에 넣고, 다 쓰면 주소를 지운다
  useEffect(() => {
    const address = URL.createObjectURL(blob)
    player.current.src = address
    return () => URL.revokeObjectURL(address)
  }, [blob])

  return <audio ref={player} controls aria-label={`${label} 녹음`} className="h-11 w-full max-w-md" />
}

export default RecordingPlayer
