import { useSyncExternalStore } from 'react'

const phone = window.matchMedia('(max-width: 700px)')

function listen(onChange) {
  phone.addEventListener('change', onChange)
  return () => phone.removeEventListener('change', onChange)
}

// 나만의 부품(커스텀 훅): 화면 폭이 휴대폰만 하면 true. 창 크기가 바뀌면 저절로 다시 알려 준다
export function useIsPhone() {
  return useSyncExternalStore(listen, () => phone.matches)
}
