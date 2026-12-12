import { IS_XMAS_SEASON_2026 } from "../Home/Home";
import "./AuthSnow.css";

// 웃는 얼굴의 작은 트리(원점 = 밑동 바닥 가운데). 바깥 <g>가 위치를,
// 안쪽 .authTree가 CSS 흔들림을 맡는다 — CSS transform이 SVG transform 속성을 덮어쓰므로 분리.
function CuteTree({ x, y, s, delay }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="authTree" style={{ animationDelay: delay }}>
        <rect x="-5" y="-9" width="10" height="11" rx="2" fill="#a0704c" />
        <g fill="#3fa36b" stroke="#3fa36b" strokeWidth="6" strokeLinejoin="round">
          <polygon points="-30,-8 30,-8 0,-48" />
          <polygon points="-23,-30 23,-30 0,-62" />
          <polygon points="-16,-50 16,-50 0,-76" />
        </g>
        {/* 가지 끝에 쌓인 눈 */}
        <polygon points="-6,-68 6,-68 0,-78" fill="#ffffff" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round" />
        <path d="M-26 -10 Q-20 -15 -14 -10 M14 -10 Q20 -15 26 -10" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        {/* 얼굴 */}
        <circle cx="-7" cy="-22" r="2.4" fill="#2b2b2b" />
        <circle cx="7" cy="-22" r="2.4" fill="#2b2b2b" />
        <circle cx="-6.2" cy="-22.8" r="0.8" fill="#ffffff" />
        <circle cx="7.8" cy="-22.8" r="0.8" fill="#ffffff" />
        <circle cx="-13" cy="-17" r="3.2" fill="#ff9db0" opacity="0.75" />
        <circle cx="13" cy="-17" r="3.2" fill="#ff9db0" opacity="0.75" />
        <path d="M-4 -17.5 Q0 -13.5 4 -17.5" stroke="#2b2b2b" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        {/* 오너먼트 + 별 */}
        <circle cx="-14" cy="-36" r="2.8" fill="#e23b45" />
        <circle cx="13" cy="-41" r="2.8" fill="#f2c14e" />
        <circle cx="-5" cy="-57" r="2.5" fill="#5aa9ff" />
        <path className="authTreeStar" d="M0 -92l2.6 5.3 5.8.8-4.2 4.1 1 5.8L0 -78.7l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="#f2c14e" />
      </g>
    </g>
  );
}

// 루돌프가 끄는 산타 썰매(왼쪽을 향함 — 오른쪽에서 왼쪽으로 날아간다)
function SantaSleigh() {
  return (
    <svg className="authSleigh" viewBox="0 -14 320 124">
      <defs>
        <linearGradient id="authFur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c48a5a" />
          <stop offset="1" stopColor="#8f5a34" />
        </linearGradient>
        <linearGradient id="authSleighRed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e5454f" />
          <stop offset="1" stopColor="#a51c26" />
        </linearGradient>
        <linearGradient id="authGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe08a" />
          <stop offset="1" stopColor="#d9a73a" />
        </linearGradient>
        <linearGradient id="authCoat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e23b45" />
          <stop offset="1" stopColor="#b8222c" />
        </linearGradient>
        <radialGradient id="authNose" cx="0.35" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#ff9a9a" />
          <stop offset="0.45" stopColor="#ee2b37" />
          <stop offset="1" stopColor="#a8121c" />
        </radialGradient>
      </defs>
      <g className="authSleighBob">
        {/* ── 루돌프 ── */}
        {/* 뒷다리(몸 뒤) — 달리는 동작으로 앞뒤로 흔들린다 */}
        <g className="authDeerLegs authDeerLegs--back" stroke="#7a4a2a" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M80 60 Q88 68 98 72" />
          <path d="M72 62 Q78 72 84 80" />
        </g>
        <g className="authDeerLegs authDeerLegs--front" stroke="#7a4a2a" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M42 60 Q32 64 24 60" />
          <path d="M48 62 Q40 72 32 78" />
        </g>
        {/* 몸통·배·꼬리 */}
        <path d="M36 52 Q40 39 60 39 Q82 39 91 49 Q95 60 85 66 Q62 72 44 66 Q34 62 36 52 Z" fill="url(#authFur)" />
        <ellipse cx="62" cy="62" rx="18" ry="4.5" fill="#ecd3ae" opacity="0.85" />
        <path d="M89 45 Q101 38 97 51 Z" fill="#f3e2c8" />
        {/* 하네스(빨간 띠 + 금 방울) */}
        <path d="M58 40 Q55 55 60 69" stroke="#b8222c" strokeWidth="3.2" fill="none" />
        {/* 목·머리 */}
        <path d="M37 53 Q29 41 31 29 L44 28 Q45 41 51 47 Z" fill="url(#authFur)" />
        <path d="M30 19 Q28 9 21 3 M28 12 Q24 11 20 7" stroke="#8a5a3b" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <path d="M35 19 Q35 9 41 2 M37 11 Q42 10 46 5 M35 15 Q30 12 28 6" stroke="#6b4428" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M38 22 Q47 15 47 24 Q43 27 38 22 Z" fill="#a86f45" />
        <path d="M40 22 Q45 19 45 23 Q43 24 40 22 Z" fill="#ecd3ae" />
        <ellipse cx="30" cy="27" rx="11" ry="9" fill="url(#authFur)" />
        <ellipse cx="20" cy="31" rx="8.5" ry="6" fill="#ecd3ae" />
        <ellipse cx="29.5" cy="24" rx="2" ry="2.5" fill="#2b2b2b" />
        <circle cx="30.2" cy="23.1" r="0.8" fill="#ffffff" />
        <circle cx="24" cy="31" r="2.4" fill="#f4a6a6" opacity="0.8" />
        <path d="M18 35 Q21 37 24 35" stroke="#6b4428" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        <circle className="authRudolphNose" cx="12.5" cy="30" r="4.6" fill="url(#authNose)" />
        <path d="M35 43 Q43 49 51 44" stroke="#b8222c" strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle cx="40" cy="47" r="2.4" fill="url(#authGold)" />
        <circle cx="46.5" cy="47.5" r="2.4" fill="url(#authGold)" />

        {/* 고삐·끄는 줄 */}
        <path d="M60 56 Q100 72 142 72" stroke="#b8222c" strokeWidth="2.2" fill="none" />
        <path d="M47 46 Q120 64 196 26" stroke="url(#authGold)" strokeWidth="1.6" fill="none" />

        {/* ── 선물 자루 ── */}
        <rect x="268" y="6" width="15" height="13" rx="2" fill="#f2c14e" />
        <path d="M275.5 6 V19 M268 12.5 H283" stroke="#d62f3a" strokeWidth="2.2" />
        <path d="M262 60 Q250 30 268 21 Q290 15 297 40 Q301 56 292 60 Z" fill="#3a9a5b" />
        <path d="M265 24 Q274 17 284 22" stroke="#1f6e3a" strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* ── 산타 ── */}
        <path d="M196 62 Q192 33 222 29 Q252 31 250 62 Z" fill="url(#authCoat)" />
        <rect x="220.5" y="31" width="5" height="19" fill="#ffffff" />
        <rect x="197" y="50" width="52" height="6.5" fill="#2b2b2b" />
        <rect x="219" y="48.6" width="9" height="9" rx="1.5" fill="none" stroke="url(#authGold)" strokeWidth="2.2" />
        {/* 흔드는 팔 */}
        <g className="authSantaArm">
          <path d="M203 40 Q190 33 187 21" stroke="url(#authCoat)" strokeWidth="8" strokeLinecap="round" fill="none" />
          <circle cx="187" cy="21" r="5" fill="#ffffff" />
          <circle cx="186" cy="14" r="5.2" fill="#2e9e55" />
        </g>
        {/* 얼굴·수염 */}
        <circle cx="224" cy="21" r="11" fill="#f6d2b8" />
        <path d="M211 21 Q208 41 224 45 Q240 41 237 21 Q231 30 224 29 Q217 30 211 21 Z" fill="#ffffff" stroke="#e3e3e3" strokeWidth="0.8" />
        <path d="M215 27 Q220 23.5 224 27 Q228 23.5 233 27 Q228 31 224 28.5 Q220 31 215 27 Z" fill="#f4f4f4" stroke="#dcdcdc" strokeWidth="0.6" />
        <path d="M217 19.5 q2 -2.2 4 0 M227 19.5 q2 -2.2 4 0" stroke="#2b2b2b" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        <circle cx="215" cy="23.5" r="2.4" fill="#f4a6a6" />
        <circle cx="233" cy="23.5" r="2.4" fill="#f4a6a6" />
        <circle cx="224" cy="24.5" r="2.3" fill="#f0a58a" />
        {/* 모자(바람에 뒤로 넘어감) */}
        <path d="M211 14 Q213 -3 232 -5 Q249 -5 256 8 L247 12 Q241 4 235 6 L238 14 Z" fill="url(#authCoat)" />
        <rect x="209" y="11" width="31" height="6.5" rx="3.2" fill="#ffffff" />
        <circle cx="256" cy="9" r="4.8" fill="#ffffff" />

        {/* ── 썰매 ── */}
        <path d="M148 66 Q146 94 176 94 H288 Q312 94 312 64 L314 36 Q306 44 300 52 Q296 60 284 60 H160 Q148 60 148 66 Z" fill="url(#authSleighRed)" />
        <path d="M150 62.5 H285 Q300 60 313 39" stroke="url(#authGold)" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M152 66 Q131 64 133 48 Q135 37 146 39 Q155 42 150 51" stroke="url(#authGold)" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M196 79 q10 -11 20 0 t20 0 t20 0" stroke="url(#authGold)" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="176" cy="78" r="3" fill="url(#authGold)" />
        <circle cx="286" cy="78" r="3" fill="url(#authGold)" />
        {/* 썰매 날 */}
        <path d="M170 94 L166 104 M278 94 L282 104" stroke="url(#authGold)" strokeWidth="3" strokeLinecap="round" />
        <path d="M137 88 Q127 85 126 93 Q127 104 142 104 H296 Q314 104 315 93" stroke="url(#authGold)" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

// [x, y, 크기, 흔들림 시작 지연] — 카드가 가운데를 가리므로 양옆에 모아 둔다
const TREES = [
  [150, 128, 0.8, "-0.4s"], [270, 134, 1.05, "-1.6s"], [370, 130, 0.7, "-2.3s"],
  [830, 130, 0.75, "-0.9s"], [935, 134, 1.1, "-2.8s"], [1060, 128, 0.85, "-1.2s"],
];

// 로그인·회원가입·이메일 인증·아이디/비밀번호 찾기 화면 뒤에 깔리는 눈 내리는 배경 +
// 바닥에 쌓인 눈과 트리. 2026년 크리스마스 시즌(Home.jsx IS_XMAS_SEASON_2026) 동안만 렌더된다.
// 부모는 position:relative(또는 fixed)여야 하고, 카드는 이 레이어 뒤 형제로 둔다.
function AuthSnow() {
  if (!IS_XMAS_SEASON_2026) return null;
  return (
    <div className="authSnow" aria-hidden="true">
      <SantaSleigh />
      <svg className="authSnowGround" viewBox="0 0 1200 170" preserveAspectRatio="xMidYMax slice">
        {/* 뒤쪽 눈 언덕(그늘진 하늘색) */}
        <path d="M0 124 Q160 98 320 118 T640 114 T960 120 T1200 108 V170 H0 Z" fill="#dbe8f5" />
        {TREES.map(([x, y, s, d]) => <CuteTree key={x} x={x} y={y} s={s} delay={d} />)}
        {/* 앞쪽 소복한 눈 */}
        <path d="M0 140 Q150 118 300 134 T600 132 T900 136 T1200 126 V170 H0 Z" fill="#f7fafd" stroke="#cfe0f1" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export default AuthSnow;
