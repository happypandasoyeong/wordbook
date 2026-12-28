import { Button } from '@/components/ui/button'

// 블록(컴포넌트): 녹음을 듣고 스스로 매기는 평가
// 스티커(props): value 지금 평가, onChange 는 평가를 바꿨을 때 알리는 함수
function SelfGrade({ value, onChange }) {
  return (
    <div className="chips items-center" role="group" aria-label="내 평가">
      <span className="text-base">내 평가</span>
      {['잘했어요', '보통이에요', '다시 연습'].map((name) => (
        <Button key={name} variant="outline" className="chip" aria-pressed={name === value} onClick={() => onChange(name)}>
          {name}
        </Button>
      ))}
    </div>
  )
}

export default SelfGrade
