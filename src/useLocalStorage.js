import { useEffect, useState } from 'react'

// 나만의 부품(커스텀 훅): useState 처럼 쓰는데, 값이 바뀔 때마다 이 브라우저에 저장까지 해 준다
// key 는 저장 상자 이름, firstValue 는 상자가 비어 있을 때 쓸 첫 값 (값을 만드는 함수여도 된다)
export function useLocalStorage(key, firstValue) {
  // 처음 켤 때 한 번: 저장해 둔 값이 있으면 꺼내고, 없으면 첫 값을 쓴다
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key))
      if (saved !== null) return saved
    } catch {
      // 저장을 못 쓰는 브라우저이거나 상자가 망가졌다면 첫 값으로 시작한다
    }
    return typeof firstValue === 'function' ? firstValue() : firstValue
  })

  // 값이 바뀔 때마다 저장 상자에 넣는다
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // 저장을 못 쓰는 브라우저에서도 단어장은 계속 쓸 수 있게 그냥 넘어간다
    }
  }, [key, value])

  return [value, setValue]
}
