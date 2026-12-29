import { useState } from 'react'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Popup from './Popup.jsx'
import { findProblem } from './newWord.js'

// 블록(컴포넌트): 예문까지 적는 단어 추가 창
// 스티커(props): words 는 지금 단어 목록, onAdd 는 새 단어를 App 에 전달하는 함수
function AddWordDialog({ words, onAdd }) {
  // 스위치(useState): 창이 열렸는지, 그리고 안내할 문제가 있는지
  const [isOpen, setIsOpen] = useState(false)
  const [error, setError] = useState(null)

  function handleOpenChange(nextOpen) {
    setIsOpen(nextOpen)
    setError(null)
  }

  function handleSubmit(event) {
    event.preventDefault() // 화면이 새로고침되는 것을 막는다
    const form = new FormData(event.currentTarget)
    const word = form.get('word').trim()
    const meaning = form.get('meaning').trim()
    const example = form.get('example').trim()
    const translation = form.get('translation').trim()

    const problem = findProblem(words, word, meaning)
    if (problem) {
      setError(problem)
      event.currentTarget.elements[problem.field].focus() // 고쳐야 할 칸으로 옮겨 준다
      return
    }

    onAdd({ word, meaning, example, translation })
    handleOpenChange(false)
  }

  const enOnly = { lang: 'en', autoCapitalize: 'none', spellCheck: false }
  const errorId = error ? 'word-error' : undefined

  return (
    <>
      <Button variant="outlined" className="chip" onClick={() => handleOpenChange(true)}>예문도 적기</Button>
      <Popup
        isOpen={isOpen}
        onClose={() => handleOpenChange(false)}
        title="단어 추가"
        description="추가한 단어는 ‘내 단어’에 놓이고, 이 브라우저에 저장돼요."
      >
        <form className="popup-form" onSubmit={handleSubmit}>
          <TextField id="new-word" name="word" label="영어" autoComplete="off" autoFocus error={error?.field === 'word'} slotProps={{ htmlInput: { ...enOnly, 'aria-describedby': errorId } }} />
          <TextField id="new-meaning" name="meaning" label="뜻" autoComplete="off" error={error?.field === 'meaning'} slotProps={{ htmlInput: { 'aria-describedby': errorId } }} />
          <TextField id="new-example" name="example" label="예문 (안 적어도 돼요)" autoComplete="off" slotProps={{ htmlInput: enOnly }} />
          <TextField id="new-translation" name="translation" label="예문 해석 (안 적어도 돼요)" autoComplete="off" />
          {error && <p id="word-error" role="alert" className="text-destructive">{error.text}</p>}
          <Button type="submit">추가</Button>
        </form>
      </Popup>
    </>
  )
}

export default AddWordDialog
