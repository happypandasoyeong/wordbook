import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

// 블록(컴포넌트): 단어 추가 창
// 스티커(props): words 는 지금 단어 목록, onAdd 는 새 단어를 App 에 전달하는 함수
function AddWordDialog({ words, onAdd }) {
  // 스위치(useState): 창이 열렸는지, 그리고 안내할 문제가 있는지
  const [isOpen, setIsOpen] = useState(false)
  const [error, setError] = useState('')

  function handleOpenChange(nextOpen) {
    setIsOpen(nextOpen)
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault() // 화면이 새로고침되는 것을 막는다
    const form = new FormData(event.currentTarget)
    const word = form.get('word').trim()
    const meaning = form.get('meaning').trim()
    const example = form.get('example').trim()
    const translation = form.get('translation').trim()

    if (!word || !meaning) {
      setError('영어와 뜻을 모두 적어 주세요.')
      event.currentTarget.elements[word ? 'meaning' : 'word'].focus() // 비어 있는 칸으로 옮겨 준다
      return
    }
    if (words.some((item) => item.word.toLowerCase() === word.toLowerCase())) {
      setError(`${word}: 이미 단어장에 있어요.`)
      event.currentTarget.elements.word.focus()
      return
    }

    onAdd({ word, meaning, example, translation })
    handleOpenChange(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="h-11 px-4 text-base">단어 추가</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain p-6">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">단어 추가</DialogTitle>
          <DialogDescription className="text-base">
            추가한 단어는 맨 위에 놓이고, 이 브라우저에 저장돼요.
          </DialogDescription>
        </DialogHeader>
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-2">
            <Label htmlFor="new-word" className="text-base">영어</Label>
            <Input id="new-word" name="word" lang="en" autoComplete="off" autoCapitalize="none" spellCheck={false} aria-describedby={error ? 'word-error' : undefined} className="h-11 md:text-base" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="new-meaning" className="text-base">뜻</Label>
            <Input id="new-meaning" name="meaning" autoComplete="off" className="h-11 md:text-base" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="new-example" className="text-base">예문 (안 적어도 돼요)</Label>
            <Input id="new-example" name="example" lang="en" autoComplete="off" spellCheck={false} className="h-11 md:text-base" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="new-translation" className="text-base">예문 해석 (안 적어도 돼요)</Label>
            <Input id="new-translation" name="translation" autoComplete="off" className="h-11 md:text-base" />
          </div>
          {error && <p id="word-error" role="alert" className="text-base text-destructive">{error}</p>}
          <Button type="submit" className="h-11 text-base">추가</Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default AddWordDialog
