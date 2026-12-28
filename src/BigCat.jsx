// 블록(컴포넌트): 머리 큰 아기 고양이. 자세(pose)에 따라 팔, 눈, 입, 소품을 바꿔 그린다
// 자세마다 무엇을 그릴지 적어 둔 표
// move 는 몸 전체의 움직임, wave 는 오른팔 흔들기, nod 는 고개 갸웃거리기 (움직임은 index.css 에 있다)
const POSES = {
  인사: { eyes: '초롱', mouth: '미소', arms: ['내림', '발바닥'], move: 'big-sway', wave: true },
  만세: { eyes: '웃음', mouth: '활짝', arms: ['번쩍', '번쩍'], move: 'big-jump' },
  만점: { eyes: '웃음', mouth: '활짝', arms: ['번쩍', '번쩍'], stars: true, move: 'big-jump' },
  응원: { eyes: '초롱', mouth: '활짝', arms: ['내림', '번쩍'], headband: true, move: 'big-sway', wave: true },
  쫑긋: { eyes: '초롱', mouth: '오', arms: ['내림', '번쩍'], sound: true, tilt: 8, nod: true },
  벌러덩: { eyes: '웃음', mouth: '미소', arms: ['번쩍', '번쩍'], lying: true, move: 'big-roll' },
}

// 오른쪽 부품은 왼쪽 부품을 거울처럼 뒤집어 그린다
const MIRROR = 'translate(320 0) scale(-1 1)'

function Arm({ kind }) {
  if (kind === '번쩍') {
    return (
      <>
        <path className="big-fur" d="M112 226 C66 212 32 172 24 112 C20 88 52 80 60 104 C68 142 90 170 122 186 Z" />
        <path d="M34 98 L36 110 M46 94 L48 107" />
      </>
    )
  }
  if (kind === '발바닥') {
    // 발바닥은 머리보다 앞에 보여야 해서 아래 Paw 에서 따로 그린다
    return (
      <>
        <path className="big-fur" d="M112 228 C76 222 48 200 34 168 L62 146 C74 168 94 182 122 188 Z" />
      </>
    )
  }
  return <path className="big-fur" d="M116 200 C98 210 88 232 96 250 C104 262 122 256 124 242 Z" />
}

// 앞으로 쑥 내민 큰 발바닥. 젤리도 보인다
function Paw() {
  return (
    <g>
      <path className="big-fur" d="M6 122 C-6 96 4 72 22 74 C26 56 48 54 54 70 C70 62 86 78 80 96 C94 104 92 130 78 142 C60 160 18 154 6 122 Z" />
      <g className="big-accent">
        <path d="M26 126 C28 110 60 106 64 122 C68 138 58 144 46 142 C34 144 24 138 26 126 Z" />
        <ellipse cx="17" cy="100" rx="7" ry="9" />
        <ellipse cx="37" cy="86" rx="7" ry="9" />
        <ellipse cx="61" cy="92" rx="7" ry="9" />
      </g>
    </g>
  )
}

function Eye({ kind }) {
  if (kind === '웃음') return <path className="big-thick" d="M100 128 C106 108 130 108 136 128" />
  return (
    <>
      <ellipse className="big-ink" cx="118" cy="122" rx="14" ry="18" />
      <circle className="big-shine" cx="123" cy="114" r="6" />
      <circle className="big-shine" cx="113" cy="131" r="3" />
    </>
  )
}

function Mouth({ kind }) {
  if (kind === '활짝') {
    return (
      <>
        <path className="big-ink" d="M138 150 C146 157 174 157 182 150 C182 174 172 184 160 184 C148 184 138 174 138 150 Z" />
        <path className="big-accent" d="M149 175 C153 166 167 166 171 175 C166 182 154 182 149 175 Z" />
      </>
    )
  }
  if (kind === '오') return <ellipse className="big-ink" cx="160" cy="162" rx="7" ry="9" />
  return <path d="M160 147 L160 151 C156 162 143 162 139 153 M160 151 C164 162 177 162 181 153" />
}

// 하이파이브: 고양이 없이 큰 발바닥만. 둘레의 짧은 선은 '찰싹' 소리
function BigPaw() {
  return (
    <svg className="big-cat big-paw" viewBox="-30 24 146 160" aria-hidden="true">
      <Paw />
      <path className="big-slap" d="M43 46 L43 30 M84 56 L94 42 M104 84 L114 78 M2 56 L-8 42 M-14 88 L-26 82 M98 146 L108 156 M-10 146 L-20 156 M43 168 L43 180" />
    </svg>
  )
}

function BigCat({ pose }) {
  if (pose === '하이파이브') return <BigPaw />

  const { eyes, mouth, arms, stars, headband, sound, tilt = 0, lying, move, wave, nod } = POSES[pose]

  const waveClass = wave ? 'big-wave' : undefined

  return (
    <svg className="big-cat" viewBox="0 0 320 300" aria-hidden="true">
      <circle className="big-back" cx="160" cy="160" r="140" />

      <g className={move}>
        <g transform={lying ? 'translate(10 34) scale(0.92) rotate(-82 160 150)' : undefined}>
          {/* 꼬리, 발, 몸통 */}
          <path className="big-tail" d="M206 268 C262 284 290 236 266 208" />
          <path className="big-tail-fur" d="M206 268 C262 284 290 236 266 208" />
          <path className="big-fur" d="M120 176 C102 206 96 244 102 286 L218 286 C224 244 218 206 200 176 Z" />
          <ellipse className="big-accent" cx="160" cy="244" rx="32" ry="34" />
          <path className="big-fur" d="M100 288 C98 270 150 268 154 286 C156 298 102 300 100 288 Z M166 286 C170 268 222 270 220 288 C218 300 164 298 166 286 Z" />

          {/* 팔 */}
          <Arm kind={arms[0]} />
          <g transform={MIRROR}>
            <g className={waveClass}><Arm kind={arms[1]} /></g>
          </g>

          {/* 머리 */}
          <g className={nod ? 'big-nod' : undefined} transform={`rotate(${tilt} 160 180)`}>
            <path
              className="big-fur"
              d="M68 128 C62 96 64 58 72 20 C93 31 110 44 122 57 C146 51 174 51 198 57 C210 44 227 31 248 20 C256 58 258 96 252 128 C246 172 206 194 160 194 C114 194 74 172 68 128 Z"
            />
            <path className="big-accent" d="M82 42 C93 50 102 57 109 65 C98 70 89 78 82 90 Z M238 42 C227 50 218 57 211 65 C222 70 231 78 238 90 Z" />
            {headband ? (
              <g>
                <path className="big-accent" d="M253 76 L292 58 L284 80 L300 96 L253 94 Z" />
                <path className="big-accent" d="M65 98 C112 78 208 78 255 98 L255 74 C208 54 112 54 65 74 Z" />
                <text className="big-text" x="160" y="82" textAnchor="middle">합격</text>
              </g>
            ) : (
              <path d="M147 60 L149 78 M160 58 L160 82 M173 60 L171 78" />
            )}
            <Eye kind={eyes} />
            <g transform={MIRROR}><Eye kind={eyes} /></g>
            <ellipse className="big-cheek" cx="92" cy="152" rx="14" ry="8" />
            <ellipse className="big-cheek" cx="228" cy="152" rx="14" ry="8" />
            <path className="big-ink" d="M152 139 C157 136 163 136 168 139 C167 144 163 147 160 147 C157 147 153 144 152 139 Z" />
            <Mouth kind={mouth} />
            <path d="M80 142 C66 138 54 137 42 138 M81 154 C68 156 56 160 46 166 M240 142 C254 138 266 137 278 138 M239 154 C252 156 264 160 274 166" />
          </g>

          {arms[1] === '발바닥' && (
            <g transform={MIRROR}>
              <g className={waveClass}>
                <g transform="translate(-16 0)"><Paw /></g>
              </g>
            </g>
          )}
        </g>
      </g>

      {/* 소품: 별, 소리 */}
      {stars && (
        <path className="big-accent" d="M160 -14 L166 1 L182 2 L170 12 L174 28 L160 19 L146 28 L150 12 L138 2 L154 1 Z M14 40 L19 52 L32 53 L22 61 L25 74 L14 67 L3 74 L6 61 L-4 53 L9 52 Z M306 40 L311 52 L324 53 L314 61 L317 74 L306 67 L295 74 L298 61 L288 53 L301 52 Z" />
      )}
      {sound && <path className="big-thick" d="M306 40 C316 52 318 68 312 82 M322 26 C338 46 342 74 332 96" />}
    </svg>
  )
}

export default BigCat
