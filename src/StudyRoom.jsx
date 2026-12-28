import { LEVELS, weeksOf } from './plan.js'

// 블록(컴포넌트): 창가의 공부방 그림. 그림 파일 없이 SVG 로 그렸다. 색은 index.css 의 .room 에 있다
// 스티커(props): time 은 '아침', '낮', '저녁', '밤'. 창밖과 스탠드 불빛이 달라진다
//               nowWeek 지금 몇 주차인지, isDone 은 그 DAY 를 끝냈는지 알려 주는 함수 (벽 달력에 표시한다)
//               isPhone 이면 물건이 모인 오른쪽만 잘라서 보여 준다
function StudyRoom({ time, nowWeek, isDone, isPhone }) {
  const isDark = time === '저녁' || time === '밤'

  return (
    <svg className="room" data-time={time} viewBox={isPhone ? '730 60 690 640' : '0 0 1440 760'} preserveAspectRatio={isPhone ? 'xMidYMax slice' : 'xMaxYMax slice'} aria-hidden="true">
      <defs>
        <clipPath id="window-glass"><rect x="790" y="110" width="400" height="340" /></clipPath>
      </defs>
      <rect className="room-wall" x="-2000" y="-1000" width="5000" height="3000" />

      {/* 창문: 하늘, 해나 달, 언덕 */}
      <rect className="room-frame" x="768" y="88" width="444" height="384" rx="6" />
      <g clipPath="url(#window-glass)">
        <rect className="room-sky" x="790" y="110" width="400" height="340" />
        {time === '밤' ? (
          <>
            <path className="room-moon" d="M1096 158 A44 44 0 1 0 1132 230 A36 36 0 1 1 1096 158 Z" />
            <path className="room-stars" d="M846 168 h.1 M902 232 h.1 M968 152 h.1 M1022 262 h.1 M872 300 h.1 M1160 300 h.1 M1000 206 h.1" />
          </>
        ) : (
          <>
            <circle className="room-sun" cx={time === '저녁' ? 900 : 1090} cy={time === '저녁' ? 336 : time === '아침' ? 262 : 186} r="42" />
            <path className="room-cloud" d="M836 214 a20 20 0 0 1 22 -20 a28 28 0 0 1 52 2 a18 18 0 0 1 20 18 Z M1000 282 a16 16 0 0 1 18 -16 a24 24 0 0 1 44 2 a15 15 0 0 1 16 14 Z" />
          </>
        )}
        <path className="room-hill-far" d="M780 388 C850 326 930 340 1000 372 C1070 330 1140 320 1200 356 L1200 460 L780 460 Z" />
        <path className="room-hill-near" d="M780 420 C870 372 980 396 1060 424 C1120 398 1170 398 1200 408 L1200 460 L780 460 Z" />
      </g>
      <path className="room-bar" d="M990 110 V450 M790 268 H1190" />
      <rect className="room-frame" x="748" y="462" width="484" height="22" rx="4" />

      {/* 벽 달력: 한 줄이 한 단계(4주). 끝낸 주는 색이 채워진다 */}
      <g className="cover-weeks">
        <path className="room-string" d="M1282 150 L1326 112 L1370 150" />
        <rect className="room-paper" x="1262" y="148" width="128" height="140" rx="4" />
        <path className="room-calendar-top" d="M1262 152 a4 4 0 0 1 4 -4 h120 a4 4 0 0 1 4 4 v24 h-128 Z" />
        {LEVELS.map((level, row) =>
          weeksOf(level).map(({ week, days }, column) => (
            <rect key={week} className="room-week" x={1273 + column * 28} y={188 + row * 32} width="22" height="22" rx="3" data-done={days.every(isDone)} data-now={week === nowWeek} />
          )),
        )}
      </g>

      {/* 책상 */}
      <rect className="room-desk" x="-2000" y="612" width="5000" height="26" />
      <rect className="room-desk-front" x="-2000" y="638" width="5000" height="900" />

      {/* 헤드폰: 넓은 화면에서만 보인다 */}
      <path className="room-headband" d="M596 604 C590 500 694 500 688 604" />
      <rect className="room-brick" x="582" y="566" width="28" height="48" rx="12" />
      <rect className="room-brick" x="674" y="566" width="28" height="48" rx="12" />

      {/* 스탠드 */}
      {isDark && <path className="room-glow" d="M862 412 L770 612 L1080 612 L930 372 Z" />}
      <path className="room-arm" d="M806 604 L768 490 L868 372" />
      <circle className="room-dark" cx="768" cy="490" r="9" />
      <path className="room-dark" d="M760 612 a46 14 0 0 1 92 0 Z" />
      <path className="room-shade" d="M838 366 C846 340 880 326 902 342 L944 372 L862 420 Z" />
      <path className="room-bulb" d="M944 372 C940 400 900 424 862 420 Z" />

      {/* 펼친 책과 연필 */}
      <path className="room-teal" d="M882 604 L1106 604 L1112 614 L876 614 Z" />
      <path className="room-paper" d="M888 606 C916 578 962 578 994 598 C1026 578 1072 578 1100 606 Z" />
      <path className="room-line" d="M994 598 V606 M918 596 C940 588 960 590 976 598 M1070 596 C1048 588 1028 590 1012 598" />

      {/* 책 더미와 커피 */}
      <rect className="room-teal" x="1140" y="582" width="170" height="30" rx="4" />
      <rect className="room-ochre" x="1152" y="554" width="150" height="28" rx="4" />
      <rect className="room-brick" x="1146" y="528" width="146" height="26" rx="4" />
      <path className="room-band" d="M1164 582 V612 M1172 582 V612 M1276 554 V582 M1164 528 V554 M1172 528 V554" />
      <path className="room-mug" d="M1188 480 H1244 L1240 520 C1239 526 1235 528 1230 528 H1202 C1197 528 1193 526 1192 520 Z" />
      <path className="room-handle" d="M1243 490 C1266 488 1264 516 1240 514" />
      <path className="room-steam" d="M1206 468 C1198 454 1214 446 1206 432 M1226 468 C1218 454 1234 446 1226 432" />

      {/* 화분 */}
      <path className="room-stem" d="M1366 556 C1364 510 1362 470 1368 420 M1366 540 C1350 510 1336 500 1322 494 M1366 530 C1384 500 1398 492 1410 484" />
      <path className="room-leaf" d="M1368 424 C1340 402 1344 366 1370 346 C1394 368 1396 402 1368 424 Z M1324 498 C1296 500 1280 480 1282 452 C1310 452 1330 470 1324 498 Z M1366 482 C1342 480 1326 462 1328 438 C1354 440 1370 456 1366 482 Z M1408 488 C1402 460 1418 442 1446 440 C1448 468 1434 488 1408 488 Z" />
      <path className="room-pot" d="M1328 550 H1406 L1396 606 C1395 610 1392 612 1388 612 H1346 C1342 612 1339 610 1338 606 Z" />
    </svg>
  )
}

export default StudyRoom
