import Card from '@mui/material/Card'
import SimilarWords from './SimilarWords.jsx'
import { splitExample } from './questions.js'

// 블록(컴포넌트): 단어 하나를 크게 보여 주는 카드. 외우기와 복습에서 함께 쓴다
// 스티커(props): item 단어, count 몇 번째인지 적을 말, isOpen 답이 열렸는지, isReversed 뜻을 보고 맞히는 중인지
//               isPlaying 소리로 듣는 중인지, onFlip 은 카드를 눌렀을 때 알리는 함수, 나머지(rest)는 카드에 그대로 붙인다
function BigCard({ item, count, isOpen, isReversed, isPlaying, onFlip, ...rest }) {
  const example = splitExample(item)
  const english = <span lang="en" translate="no">{item.word}</span>

  return (
    <Card component="article" className="focus-card" data-open={isOpen} {...rest}>
      <button type="button" className="focus-flip" aria-expanded={isOpen} disabled={isPlaying} onClick={onFlip}>
        <span className="focus-count">{count}{item.part && `, ${item.part}`}</span>
        <strong className="focus-word" data-long={isReversed || item.word.length > 11}>
          <span className="marker">{isReversed ? item.meaning : english}</span>
        </strong>
      </button>
      <div className="focus-answer">
        {/* 가려져 있을 때는 화면 읽어 주는 프로그램도 읽지 않게 한다 */}
        <div className="focus-detail" aria-hidden={!isOpen}>
          <p className="focus-meaning">{isReversed ? english : item.meaning}</p>
          <SimilarWords item={item} />
          {item.example && (
            <div>
              <p className="example" lang="en" translate="no">
                {example ? <>{example.before}<b>{example.word}</b>{example.after}</> : item.example}
              </p>
              <p className="translation">{item.translation}</p>
            </div>
          )}
        </div>
        <span className="focus-film" aria-hidden="true">{isPlaying ? '뜻을 떠올려 보세요' : '눌러서 확인하기'}</span>
      </div>
    </Card>
  )
}

export default BigCard
