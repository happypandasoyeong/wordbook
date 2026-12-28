import CatHead from './CatHead.jsx'

// 블록(컴포넌트): 화면에 나오는 큰 고양이. 자세(pose)에 따라 앞발, 표정, 소품을 바꿔 그린다
// arm 은 들어 올린 앞발(빈손 또는 커피), sign 은 들고 있는 카드의 글
// move 는 몸 전체의 움직임, nod 는 고개 갸웃거리기 (움직임은 index.css 에 있다)
const POSES = {
  인사: { eyes: '뜸', mouth: '미소', arm: '빈손' },
  건배: { eyes: '감음', mouth: '미소', arm: '커피', move: 'big-lift' },
  만점: { eyes: '감음', mouth: '미소', arm: '커피', move: 'big-lift', sparks: true },
  응원: { eyes: '뜸', mouth: '미소', sign: '한 번 더', move: 'big-lift' },
  쫑긋: { eyes: '뜸', mouth: '다뭄', nod: true, sound: true },
}

// 들어 올린 앞발. 어깨를 축으로 흔들린다
function RaisedArm({ kind }) {
  return (
    <g className="big-wave">
      <path className="cat-limb" d="M196 182 C226 176 246 148 250 112" />
      {kind === '커피' ? (
        <>
          <path className="cat-gold" d="M230 56 L272 56 L268 100 C266 108 236 108 234 100 Z" />
          <path className="cat-handle" d="M272 66 C290 64 290 88 270 88" />
          <path className="cat-steam" d="M243 46 C238 36 248 30 243 20 M258 46 C253 36 263 30 258 20" />
          <ellipse className="cat-light" cx="250" cy="106" rx="18" ry="13" />
        </>
      ) : (
        <>
          <ellipse className="cat-light" cx="251" cy="100" rx="19" ry="21" />
          <path className="cat-shade" d="M243 107 C244 100 258 100 259 107 C260 114 242 114 243 107 Z M239 94 A3.5 4.5 0 1 0 246 94 A3.5 4.5 0 1 0 239 94 M247.500 89 A3.5 4.5 0 1 0 254.500 89 A3.5 4.5 0 1 0 247.500 89 M256 94 A3.5 4.5 0 1 0 263 94 A3.5 4.5 0 1 0 256 94" />
        </>
      )}
    </g>
  )
}

// 하이파이브: 고양이 없이 큰 발바닥만
function BigPaw() {
  return (
    <svg className="big-cat big-paw" viewBox="-37 24 160 160" aria-hidden="true">
      <circle className="big-back" cx="43" cy="104" r="68" />
      <circle className="big-slap" cx="43" cy="104" r="76" />
      <path className="cat-fur" d="M4 118 C4 96 20 84 43 84 C66 84 82 96 82 118 C82 142 66 154 43 154 C20 154 4 142 4 118 Z" />
      <ellipse className="cat-fur" cx="9" cy="92" rx="14" ry="18" transform="rotate(-18 9 92)" />
      <ellipse className="cat-fur" cx="31" cy="74" rx="14" ry="19" transform="rotate(-6 31 74)" />
      <ellipse className="cat-fur" cx="55" cy="74" rx="14" ry="19" transform="rotate(6 55 74)" />
      <ellipse className="cat-fur" cx="77" cy="92" rx="14" ry="18" transform="rotate(18 77 92)" />
      <path className="cat-pad" d="M43 102 C54 102 65 116 64 127 C63 138 52 136 43 136 C34 136 23 138 22 127 C21 116 32 102 43 102 Z" />
      <ellipse className="cat-pad" cx="9" cy="91" rx="6.5" ry="9" transform="rotate(-18 9 91)" />
      <ellipse className="cat-pad" cx="31" cy="73" rx="6.5" ry="9.500" transform="rotate(-6 31 73)" />
      <ellipse className="cat-pad" cx="55" cy="73" rx="6.5" ry="9.500" transform="rotate(6 55 73)" />
      <ellipse className="cat-pad" cx="77" cy="91" rx="6.5" ry="9" transform="rotate(18 77 91)" />
    </svg>
  )
}

// 휴식: 식빵처럼 웅크리고 눈을 감은 고양이
function RestingCat() {
  return (
    <svg className="big-cat" viewBox="0 0 320 300" aria-hidden="true">
      <circle className="big-back" cx="160" cy="160" r="140" />
      <path className="cat-fur big-breathe" d="M62 290 C52 226 112 186 186 190 C254 194 286 238 274 290 Z" />
      <g transform="translate(-44 142)"><CatHead eyes="감음" mouth="미소" /></g>
      <path className="cat-tail" d="M266 268 C262 286 226 284 176 283" />
    </svg>
  )
}

function BigCat({ pose }) {
  if (pose === '하이파이브') return <BigPaw />
  if (pose === '휴식') return <RestingCat />

  const { eyes, mouth, arm, sign, move, nod, sparks, sound } = POSES[pose]

  return (
    <svg className="big-cat" viewBox="0 0 320 300" aria-hidden="true">
      <circle className="big-back" cx="160" cy="160" r="140" />
      <g className={move}>
        {/* 꼬리와 몸통 */}
        <path className="cat-tail" d="M206 276 C264 282 286 238 262 204" />
        <path className="cat-fur" d="M160 118 C126 122 110 164 104 212 C99 252 102 282 122 290 L198 290 C218 282 221 252 216 212 C210 164 194 122 160 118 Z" />
        <path className="cat-light" d="M160 134 C142 138 137 158 141 178 C146 194 154 202 160 206 C166 202 174 194 179 178 C183 158 178 138 160 134 Z" />
        <path className="cat-crease" d="M160 222 L160 284" />
        <path className="cat-light" d="M124 290 C122 276 156 275 157 290 Z M163 290 C164 275 198 276 196 290 Z" />

        {/* 목줄 */}
        <path className="cat-collar" d="M130 134 C146 144 174 144 190 134" />
        <circle className="cat-gold" cx="160" cy="149" r="7" />

        <g className={nod ? 'big-nod' : undefined}><CatHead eyes={eyes} mouth={mouth} /></g>
        {arm && <RaisedArm kind={arm} />}

        {/* 두 발로 든 카드 */}
        {sign && (
          <g>
            <rect className="cat-paper" x="84" y="186" width="152" height="66" rx="4" />
            <text className="big-text" x="160" y="229" textAnchor="middle">{sign}</text>
            <ellipse className="cat-light" cx="88" cy="222" rx="13" ry="17" />
            <ellipse className="cat-light" cx="232" cy="222" rx="13" ry="17" />
          </g>
        )}
      </g>

      {sparks && <path className="cat-spark" d="M60 40 L60 64 M48 52 L72 52 M34 104 L34 120 M26 112 L42 112 M100 6 L100 22 M92 14 L108 14" />}
      {sound && <path className="cat-spark" d="M232 40 C242 50 244 64 239 76 M250 28 C266 46 270 70 260 90" />}
    </svg>
  )
}

export default BigCat
