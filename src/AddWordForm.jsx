import { useState } from 'react'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import { findProblem } from './newWord.js'

// 블록(컴포넌트): 맨 위에서 단어와 뜻만 적어 바로 추가하는 칸
// 스티커(props): words 는 지금 단어 목록, onAdd 는 새 단어를 App 에 전달하는 함수, children 은 옆에 놓을 단추
function AddWordForm({ words, onAdd, children }) {
  const [error, setError] = useState(null) // 스위치(useState): 안내할 문제와 고칠 칸

  function handleSubmit(event) {
    event.preventDefault() // 화면이 새로고침되는 것을 막는다
    const form = event.currentTarget
    const word = form.elements.word.value.trim()
    const meaning = form.elements.meaning.value.trim()

    const problem = findProblem(words, word, meaning)
    if (problem) {
      setError(problem)
      form.elements[problem.field].focus() // 고쳐야 할 칸으로 옮겨 준다
      return
    }

    onAdd({ word, meaning })
    setError(null)
    form.reset()
    form.elements.word.focus() // 이어서 또 적을 수 있게 한다
  }

  const errorId = error ? 'quick-error' : undefined

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <TextField name="word" placeholder="단어" autoComplete="off" error={error?.field === 'word'} slotProps={{ htmlInput: { lang: 'en', autoCapitalize: 'none', spellCheck: false, 'aria-label': '추가할 단어', 'aria-describedby': errorId } }} />
      <TextField name="meaning" placeholder="뜻" autoComplete="off" error={error?.field === 'meaning'} slotProps={{ htmlInput: { 'aria-label': '추가할 단어의 뜻', 'aria-describedby': errorId } }} />
      <div className="chips">
        <Button type="submit">추가</Button>
        {children}
      </div>
      {error && <p id="quick-error" role="alert">{error.text}</p>}
    </form>
  )
}

export default AddWordForm
