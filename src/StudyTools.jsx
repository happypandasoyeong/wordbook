import { Input } from '@/components/ui/input'

// 블록(컴포넌트): 머리말에 들어가는 도구들. 검색과 단어 추가는 목록(isList)으로 볼 때만 나온다
// 스티커(props): picker DAY 고르기, options 외우는 방법, addForm 단어 추가 칸
//               휴대폰(isPhone)에서는 picker 와 options 가 아래에서 열리는 창으로 옮겨 간다
function StudyTools({ query, onQuery, picker, options, addForm, isList, isPhone }) {
  const search = (
    <div className="tools">
      <Input
        type="search"
        name="search"
        autoComplete="off"
        aria-label="단어 검색"
        placeholder="영어나 뜻으로 검색…"
        className="h-11 bg-background text-foreground md:text-base"
        value={query}
        onChange={(event) => onQuery(event.target.value)}
      />
    </div>
  )

  if (!isList) return isPhone ? null : <>{options}{picker}</>
  if (isPhone) return <>{search}{addForm}</>
  return <>{search}{picker}{addForm}{options}</>
}

export default StudyTools
