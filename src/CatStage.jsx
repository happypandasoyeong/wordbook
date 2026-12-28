import { useEffect } from 'react'
import BigCat from './BigCat.jsx'

// 무대에 머무는 시간(1000 = 1초). index.css 의 cat-pop, paw-hit 과 같은 시간
const CAT_TIME = 2600
const PAW_TIME = 1500

// 블록(컴포넌트): 고양이 무대. 보통은 화면 아래에서 고양이가 튀어나오고,
// 하이파이브만 화면 한가운데에 큰 발바닥이 나온다
// 스티커(props): scene 은 지금 장면 { id, pose, text }. 없으면 무대가 비어 있다
function CatStage({ scene, onEnd }) {
  const isPaw = scene?.pose === '하이파이브'

  useEffect(() => {
    if (!scene) return
    const timer = setTimeout(onEnd, isPaw ? PAW_TIME : CAT_TIME)
    return () => clearTimeout(timer)
  }, [scene, isPaw, onEnd])

  return (
    <div className={isPaw ? 'cat-stage paw-stage' : 'cat-stage'} role="status">
      {/* key 가 바뀌면 처음부터 다시 튀어나온다 */}
      {scene && (
        <div key={scene.id} className={isPaw ? 'paw-actor' : 'cat-actor'}>
          <p className="cat-says">{scene.text}</p>
          <BigCat pose={scene.pose} />
        </div>
      )}
    </div>
  )
}

export default CatStage
