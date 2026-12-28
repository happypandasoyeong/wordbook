import CatHead from './CatHead.jsx'

// 블록(컴포넌트): 커피를 옆에 두고 책을 읽는 고양이. 그림 파일 없이 SVG 로 그렸다
// 눈 깜빡임은 index.css 의 .cat-eye 에 있다
function ReadingCat() {
  return (
    <svg className="cat" viewBox="14 0 212 168" aria-hidden="true">
      <path className="cat-fur" d="M54 160 C54 128 70 108 100 108 C130 108 146 128 146 160 Z" />
      <g transform="translate(-60 -12)"><CatHead /></g>

      {/* 펼친 책: 뒤쪽 표지, 앞쪽 종이 */}
      <path className="cat-gold" d="M16 124 L184 124 L184 164 C156 156 124 158 100 168 C76 158 44 156 16 164 Z" />
      <path className="cat-paper" d="M22 118 C48 110 78 112 100 124 C122 112 152 110 178 118 L178 158 C152 150 122 152 100 164 C78 152 48 150 22 158 Z" />
      <path className="cat-print" d="M100 125 L100 162 M36 126 C50 123 68 125 84 131 M36 135 C50 132 68 134 84 140 M116 131 C132 125 150 123 164 126 M116 140 C132 134 150 132 164 135" />
      <ellipse className="cat-light" cx="44" cy="116" rx="14" ry="8" />
      <ellipse className="cat-light" cx="156" cy="116" rx="14" ry="8" />

      {/* 커피 */}
      <path className="cat-gold" d="M192 134 L216 134 L214 160 C213 165 195 165 194 160 Z" />
      <path className="cat-handle" d="M216 140 C226 139 226 153 215 153" />
      <path className="cat-steam" d="M200 127 C197 121 203 118 200 112 M209 127 C206 121 212 118 209 112" />
    </svg>
  )
}

export default ReadingCat
