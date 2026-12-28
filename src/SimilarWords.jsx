// 블록(컴포넌트): 함께 외울 비슷한 단어와 비슷한 표현. 직접 추가한 단어에는 없어서 아무것도 안 나온다
function SimilarWords({ item }) {
  if (!item.similar) return null
  return (
    <div className="similar">
      <p>비슷한 단어 <b lang="en" translate="no">{item.similar.join(', ')}</b></p>
      {item.phrase && (
        <p>비슷한 표현 <b lang="en" translate="no">{item.phrase}</b> <span>{item.phraseMeaning}</span></p>
      )}
    </div>
  )
}

export default SimilarWords
