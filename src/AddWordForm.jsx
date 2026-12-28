import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { findProblem } from './newWord.js'

// 블록(컴포넌트): 맨 위에서 단어와 뜻만 적어 바로 추가하는 칸
// 스티커(props): words 는 지금 단어 목록, onAdd 는 새 단어를 App 에 전달하는 함수, children 은 옆에 놓을 단추
function AddWordForm({ words, onAdd, children }) {
  const [error, setError] = useState('') // 스위치(useState): 안내할 문제

  function handleSubmit(event) {
    event.preventDefault() // 화면이 새로고침되는 것을 막는다
    const form = event.currentTarget
    const word = form.elements.word.value.trim()
    const meaning = form.elements.meaning.value.trim()

    const problem = findProblem(words, word, meaning)
    if (problem) {
      setError(problem.text)
      form.elements[problem.field].focus() // 고쳐야 할 칸으로 옮겨 준다
      return
    }

    onAdd({ word, meaning })
    setError('')
    form.reset()
    form.elements.word.focus() // 이어서 또 적을 수 있게 한다
  }

  const inputClass = 'h-11 bg-background text-foreground md:text-base'
  const errorId = error ? 'quick-error' : undefined

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <Input name="word" lang="en" autoComplete="off" autoCapitalize="none" spellCheck={false} aria-label="추가할 단어" placeholder="단어" aria-describedby={errorId} className={inputClass} />
      <Input name="meaning" autoComplete="off" aria-label="추가할 단어의 뜻" placeholder="뜻" aria-describedby={errorId} className={inputClass} />
      <div className="chips">
        <Button type="submit" className="h-11 px-5 text-base">추가</Button>
        {children}
      </div>
      {error && <p id="quick-error" role="alert">{error}</p>}
    </form>
  )
}

export default AddWordForm
