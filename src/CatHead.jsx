// 블록(컴포넌트): 안경 쓴 회색 고양이의 얼굴. 머리말 그림과 큰 고양이가 함께 쓴다
// 스티커(props): eyes 는 '뜸' 또는 '감음', mouth 는 '다뭄' 또는 '미소'
const MIRROR = 'translate(320 0) scale(-1 1)' // 오른쪽 부품은 왼쪽을 거울처럼 뒤집어 그린다

function Eye({ kind }) {
  if (kind === '감음') return <path className="cat-line" d="M126 88 C132 95 146 95 152 88" />
  return (
    <g className="cat-eye">
      <path className="cat-iris" d="M124 89 C130 77 145 77 152 90 C144 98 130 98 124 89 Z" />
      <ellipse className="cat-ink" cx="139" cy="88" rx="4" ry="8" />
      <path className="cat-line" d="M123 88 C130 76 146 76 153 89" />
    </g>
  )
}

function CatHead({ eyes = '뜸', mouth = '다뭄' }) {
  return (
    <g>
      <path
        className="cat-fur"
        d="M108 86 C105 62 107 40 112 16 C127 25 139 37 146 47 C155 44 165 44 174 47 C181 37 193 25 208 16 C213 40 215 62 212 86 C211 114 190 134 160 134 C130 134 109 114 108 86 Z"
      />
      <path className="cat-shade" d="M117 30 C125 36 132 43 136 50 C128 55 121 62 117 70 C115 56 115 43 117 30 Z M203 30 C195 36 188 43 184 50 C192 55 199 62 203 70 C205 56 205 43 203 30 Z" />
      <ellipse className="cat-light" cx="160" cy="111" rx="24" ry="16" />
      <Eye kind={eyes} />
      <g transform={MIRROR}><Eye kind={eyes} /></g>
      {/* 안경 */}
      <path className="cat-glasses" d="M118 88 A20 20 0 1 0 158 88 A20 20 0 1 0 118 88 M162 88 A20 20 0 1 0 202 88 A20 20 0 1 0 162 88 M158 86 L162 86 M118 86 L109 82 M202 86 L211 82" />
      <path className="cat-ink" d="M154 103 C158 101 162 101 166 103 C165 107 162 109 160 109 C158 109 155 107 154 103 Z" />
      <path className="cat-line" d={mouth === '미소' ? 'M160 109 L160 113 C156 121 147 120 144 114 M160 113 C164 121 173 120 176 114' : 'M160 109 L160 113 C157 117 151 117 148 114 M160 113 C163 117 169 117 172 114'} />
      <path className="cat-whisker" d="M134 109 L100 104 M134 114 L102 118 M186 109 L220 104 M186 114 L218 118" />
    </g>
  )
}

export default CatHead
