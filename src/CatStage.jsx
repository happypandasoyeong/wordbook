import { useEffect } from 'react'
import { Danbi } from './Danbi.jsx'

function CatStage({ scene, onEnd }) {
  useEffect(() => {
    if (!scene) return
    const timer = setTimeout(onEnd, 2600)
    return () => clearTimeout(timer)
  }, [scene, onEnd])

  return (
    <div className="cat-stage" role="status">
      {/* key 가 바뀌면 처음부터 다시 튀어나온다 */}
      {scene && (
        <div key={scene.id} className="cat-actor">
          <p className="cat-says">{scene.text}</p>
          <Danbi pose={scene.pose} />
        </div>
      )}
    </div>
  )
}

export default CatStage
