/* 직접 그린 단순화 도식 (저작권 문제 없는 SVG). 색은 CSS 변수로 다크모드 대응 */
const A = 'var(--accent)';
const AW = 'var(--accent-weak)';
const L = 'var(--line)';
const C = 'var(--card)';
const T3 = 'var(--text-3)';

function Label({ x, y, en, ko, anchor = 'middle' }) {
  return (
    <text x={x} y={y} textAnchor={anchor}>
      <tspan className="fig-label">{ko}</tspan>
      {en && (
        <tspan className="fig-text" x={x} dy="14">
          {en}
        </tspan>
      )}
    </text>
  );
}

function Body({ x = 0, y = 0, s = 1 }) {
  // 단순한 사람 실루엣 (해부학적 자세)
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={AW} stroke={A} strokeWidth="1.5">
      <circle cx="50" cy="18" r="14" />
      <path d="M34 36h32l6 50-8 2-4-34v40l4 70h-12l-6-56-6 56H28l4-70V54l-4 34-8-2z" />
    </g>
  );
}

export function Planes() {
  return (
    <svg viewBox="0 0 360 250" role="img" aria-label="인체의 세 가지 면">
      {/* 시상면 */}
      <g>
        <Body x={20} y={20} s={0.82} />
        <rect x="58" y="12" width="6" height="190" fill={A} opacity="0.35" rx="2" />
        <Label x={61} y={222} ko="시상면" en="sagittal" />
      </g>
      {/* 이마면 */}
      <g>
        <Body x={135} y={20} s={0.82} />
        <rect x="140" y="98" width="72" height="6" fill="#f59f00" opacity="0.45" rx="2" transform="rotate(90 176 101)" />
        <path d="M150 30 L205 30 L205 190 L150 190 Z" fill="#f59f00" opacity="0.12" />
        <Label x={176} y={222} ko="이마면(관상면)" en="frontal · coronal" />
      </g>
      {/* 가로면 */}
      <g>
        <Body x={250} y={20} s={0.82} />
        <rect x="246" y="92" width="100" height="6" fill="#0ea371" opacity="0.45" rx="2" />
        <Label x={296} y={222} ko="가로면(수평면)" en="transverse" />
      </g>
    </svg>
  );
}

export function Quadrant() {
  return (
    <svg viewBox="0 0 360 230" role="img" aria-label="배의 4분할">
      <ellipse cx="180" cy="112" rx="120" ry="96" fill={AW} stroke={A} strokeWidth="1.5" />
      <line x1="180" y1="16" x2="180" y2="208" stroke={A} strokeWidth="2" />
      <line x1="60" y1="112" x2="300" y2="112" stroke={A} strokeWidth="2" />
      <circle cx="180" cy="112" r="5" fill={A} />
      <Label x={120} y={70} ko="오른윗배" en="RUQ · 간, 쓸개" />
      <Label x={240} y={70} ko="왼윗배" en="LUQ · 위, 지라" />
      <Label x={120} y={150} ko="오른아랫배" en="RLQ · 충수" />
      <Label x={240} y={150} ko="왼아랫배" en="LLQ · 구불창자" />
      <text x="180" y="226" textAnchor="middle" className="fig-text">환자 기준 좌우 (보는 사람과 반대)</text>
    </svg>
  );
}

export function Spine() {
  const seg = [
    { n: '목뼈', e: 'cervical C1–C7', c: 7, color: '#3182f6' },
    { n: '등뼈', e: 'thoracic T1–T12', c: 12, color: '#8b5cf6' },
    { n: '허리뼈', e: 'lumbar L1–L5', c: 5, color: '#0ea371' },
    { n: '엉치뼈', e: 'sacrum', c: 1, color: '#f59f00' },
    { n: '꼬리뼈', e: 'coccyx', c: 1, color: '#ef4444' },
  ];
  let y = 14;
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="척주의 구분">
      {seg.map((s) => {
        const h = s.c === 1 ? 22 : 9;
        const start = y;
        const boxes = Array.from({ length: s.c }).map((_, i) => {
          const yy = y + i * (h + 3);
          return <rect key={i} x={s.c === 1 ? 108 : 112} y={yy} width={s.c === 1 ? 40 : 32} height={h} rx="3" fill={s.color} opacity="0.85" />;
        });
        y += s.c * (h + 3) + 6;
        const mid = (start + y - 6) / 2;
        return (
          <g key={s.n}>
            {boxes}
            <line x1="156" y1={mid} x2="186" y2={mid} className="fig-line" />
            <text x="192" y={mid - 1} className="fig-label">{s.n}</text>
            <text x="192" y={mid + 13} className="fig-text">{s.e}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function Brain() {
  return (
    <svg viewBox="0 0 360 230" role="img" aria-label="대뇌의 엽">
      <path d="M70 130 C60 60 150 20 220 35 C290 45 320 100 300 140 C290 165 250 168 230 160 L150 160 C110 165 76 160 70 130 Z" fill={AW} stroke={A} strokeWidth="1.5" />
      <path d="M170 40 C175 80 160 110 165 160" stroke={A} strokeWidth="1.5" fill="none" />
      <path d="M95 122 C140 112 190 118 230 112" stroke={A} strokeWidth="1.5" fill="none" />
      <path d="M245 45 C250 90 245 120 260 158" stroke={A} strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
      <path d="M210 160 C215 185 235 200 255 196 C280 192 290 172 282 158" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="1.5" />
      <path d="M195 160 L200 215 L215 215 L218 162" fill={C} stroke={T3} strokeWidth="1.5" />
      <Label x={115} y={80} ko="이마엽" en="frontal" />
      <Label x={208} y={76} ko="마루엽" en="parietal" />
      <Label x={280} y={110} ko="뒤통수엽" en="occipital" />
      <Label x={140} y={140} ko="관자엽" en="temporal" />
      <Label x={252} y={182} ko="소뇌" en="" />
      <text x="160" y="212" textAnchor="end" className="fig-text">뇌줄기 brain stem</text>
    </svg>
  );
}

function Flow({ items, aria }) {
  // 세로 흐름도
  const h = 34;
  const gap = 12;
  const H = items.length * (h + gap);
  return (
    <svg viewBox={`0 0 360 ${H}`} role="img" aria-label={aria}>
      {items.map((it, i) => {
        const y = i * (h + gap);
        return (
          <g key={i}>
            <rect x="60" y={y} width="240" height={h} rx="12" fill={it.hi ? A : AW} stroke={it.hi ? 'none' : A} strokeWidth="1" opacity={it.hi ? 0.95 : 1} />
            <text x="180" y={y + 21} textAnchor="middle" className="fig-label" style={it.hi ? { fill: '#fff' } : null}>
              {it.ko} <tspan className="fig-text" style={it.hi ? { fill: '#fff', opacity: 0.85 } : null}>{it.en}</tspan>
            </text>
            {i < items.length - 1 && <path d={`M180 ${y + h + 2} v${gap - 4} m-4 -4 l4 4 l4 -4`} stroke={T3} strokeWidth="1.5" fill="none" />}
          </g>
        );
      })}
    </svg>
  );
}

export const Digestive = () => (
  <Flow
    aria="소화관 경로"
    items={[
      { ko: '입', en: 'oral cavity' },
      { ko: '인두 → 식도', en: 'pharynx · esophagus' },
      { ko: '위', en: 'stomach', hi: true },
      { ko: '샘창자 → 빈창자 → 돌창자', en: 'small intestine' },
      { ko: '막창자 → 잘록창자', en: 'large intestine' },
      { ko: '곧창자 → 항문', en: 'rectum · anus' },
    ]}
  />
);

export const Lung = () => (
  <Flow
    aria="공기의 이동 경로"
    items={[
      { ko: '코 · 코안', en: 'nose' },
      { ko: '인두', en: 'pharynx' },
      { ko: '후두', en: 'larynx' },
      { ko: '기관', en: 'trachea' },
      { ko: '기관지 → 세기관지', en: 'bronchus' },
      { ko: '허파꽈리 (가스교환)', en: 'alveolus', hi: true },
    ]}
  />
);

export const Urinary = () => (
  <Flow
    aria="소변의 이동 경로"
    items={[
      { ko: '콩팥 (소변 생성)', en: 'kidney', hi: true },
      { ko: '콩팥깔때기', en: 'renal pelvis' },
      { ko: '요관', en: 'ureter' },
      { ko: '방광 (저장)', en: 'bladder' },
      { ko: '요도 (배출)', en: 'urethra' },
    ]}
  />
);

export function Heart() {
  // 4개의 방 + 순환 화살표
  const box = (x, y, ko, en, red) => (
    <g>
      <rect x={x} y={y} width="110" height="56" rx="14" fill={red ? '#fdecee' : '#e8f3ff'} stroke={red ? '#ef4444' : '#3182f6'} strokeWidth="1.5" />
      <text x={x + 55} y={y + 25} textAnchor="middle" style={{ fill: '#191f28', fontSize: 13, fontWeight: 700 }}>{ko}</text>
      <text x={x + 55} y={y + 41} textAnchor="middle" style={{ fill: '#4e5968', fontSize: 11, fontWeight: 600 }}>{en}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="심장의 네 방과 혈액 순환">
      <text x="180" y="16" textAnchor="middle" className="fig-text">← 환자의 오른쪽 · 왼쪽 →</text>
      {box(55, 70, '오른심방', 'right atrium', false)}
      {box(195, 70, '왼심방', 'left atrium', true)}
      {box(55, 160, '오른심실', 'right ventricle', false)}
      {box(195, 160, '왼심실', 'left ventricle', true)}
      <text x="110" y="148" textAnchor="middle" className="fig-text">삼첨판 ↓</text>
      <text x="250" y="148" textAnchor="middle" className="fig-text">승모판 ↓</text>
      <text x="110" y="44" textAnchor="middle" className="fig-label">대정맥 ↓</text>
      <text x="110" y="60" textAnchor="middle" className="fig-text">온몸에서 정맥혈</text>
      <text x="250" y="44" textAnchor="middle" className="fig-label">허파정맥 ↓</text>
      <text x="250" y="60" textAnchor="middle" className="fig-text">폐에서 동맥혈</text>
      <text x="110" y="240" textAnchor="middle" className="fig-label">↓ 허파동맥</text>
      <text x="110" y="256" textAnchor="middle" className="fig-text">폐로 (폐순환)</text>
      <text x="250" y="240" textAnchor="middle" className="fig-label">↓ 대동맥</text>
      <text x="250" y="256" textAnchor="middle" className="fig-text">온몸으로 (체순환)</text>
      <text x="180" y="290" textAnchor="middle" className="fig-text">파랑: 정맥혈(산소 적음) · 빨강: 동맥혈(산소 많음)</text>
    </svg>
  );
}

export function Ear() {
  return (
    <svg viewBox="0 0 360 210" role="img" aria-label="귀의 구조">
      <rect x="10" y="40" width="110" height="120" rx="16" fill={AW} />
      <rect x="125" y="40" width="95" height="120" rx="16" fill="#fff4d6" />
      <rect x="225" y="40" width="125" height="120" rx="16" fill="#e3f7ef" />
      <path d="M30 70 C10 90 15 140 45 140 C55 120 40 110 50 95 C55 85 50 70 30 70 Z" fill={C} stroke={A} strokeWidth="1.5" />
      <rect x="50" y="94" width="72" height="14" rx="7" fill={C} stroke={A} strokeWidth="1.5" />
      <line x1="124" y1="78" x2="124" y2="126" stroke="#f59f00" strokeWidth="4" strokeLinecap="round" />
      <circle cx="146" cy="96" r="7" fill="#f59f00" />
      <circle cx="168" cy="102" r="7" fill="#f59f00" />
      <rect x="184" y="98" width="20" height="10" rx="4" fill="#f59f00" />
      <path d="M262 112 m-22 0 a22 22 0 1 0 44 0 a16 16 0 1 0 -32 0 a10 10 0 1 0 20 0" fill="none" stroke="#0ea371" strokeWidth="3" />
      <path d="M232 92 c0 -30 30 -30 30 -6 M244 92 c6 -24 34 -20 30 4" fill="none" stroke="#0ea371" strokeWidth="2.5" />
      <text x="65" y="30" textAnchor="middle" className="fig-label">바깥귀</text>
      <text x="172" y="30" textAnchor="middle" className="fig-label">가운데귀</text>
      <text x="288" y="30" textAnchor="middle" className="fig-label">속귀</text>
      <text x="65" y="180" textAnchor="middle" className="fig-text">귓바퀴 · 바깥귀길</text>
      <text x="124" y="196" textAnchor="middle" className="fig-text">고막</text>
      <text x="172" y="180" textAnchor="middle" className="fig-text">망치·모루·등자뼈</text>
      <text x="288" y="180" textAnchor="middle" className="fig-text">반고리관 · 달팽이</text>
    </svg>
  );
}

export function Eye() {
  return (
    <svg viewBox="0 0 360 220" role="img" aria-label="눈알의 구조">
      <circle cx="190" cy="110" r="80" fill={C} stroke={T3} strokeWidth="6" />
      <circle cx="190" cy="110" r="74" fill="none" stroke="#ef4444" strokeWidth="3" opacity="0.6" />
      <circle cx="190" cy="110" r="69" fill="none" stroke="#f59f00" strokeWidth="3" />
      <path d="M112 70 a50 50 0 0 0 0 80" fill="none" stroke={A} strokeWidth="5" />
      <ellipse cx="132" cy="110" rx="10" ry="26" fill={AW} stroke={A} strokeWidth="1.5" />
      <line x1="122" y1="80" x2="122" y2="96" stroke="#8b5cf6" strokeWidth="5" />
      <line x1="122" y1="124" x2="122" y2="140" stroke="#8b5cf6" strokeWidth="5" />
      <rect x="268" y="102" width="70" height="16" rx="8" fill="#fde68a" stroke="#f59f00" />
      <circle cx="262" cy="110" r="5" fill="#f59f00" />
      <text x="70" y="40" className="fig-label">각막 cornea</text>
      <line x1="100" y1="44" x2="110" y2="70" className="fig-line" />
      <text x="40" y="196" className="fig-label">홍채 iris</text>
      <line x1="80" y1="186" x2="120" y2="140" className="fig-line" />
      <text x="20" y="116" className="fig-label">수정체</text>
      <text x="20" y="130" className="fig-text">lens</text>
      <line x1="62" y1="112" x2="120" y2="110" className="fig-line" />
      <text x="200" y="22" className="fig-label">공막 sclera</text>
      <text x="230" y="206" className="fig-label">망막 retina</text>
      <line x1="244" y1="194" x2="236" y2="170" className="fig-line" />
      <text x="275" y="94" className="fig-text">시각신경</text>
      <text x="236" y="134" className="fig-text">황반</text>
      <text x="190" y="114" textAnchor="middle" className="fig-text">유리체</text>
    </svg>
  );
}

const MAP = { planes: Planes, quadrant: Quadrant, spine: Spine, brain: Brain, digestive: Digestive, lung: Lung, urinary: Urinary, heart: Heart, ear: Ear, eye: Eye };
const CAPTION = {
  planes: '인체를 나누는 세 가지 면',
  quadrant: '배의 임상적 4분할',
  spine: '척주의 구분 (목 7 · 등 12 · 허리 5)',
  brain: '대뇌의 엽과 소뇌·뇌줄기',
  digestive: '음식물이 지나가는 길',
  lung: '공기가 지나가는 길',
  urinary: '소변이 만들어져 나가는 길',
  heart: '심장의 네 방과 혈액의 흐름',
  ear: '귀의 구조',
  eye: '눈알의 구조 (가로 단면)',
};
export const FIGS_BY_CH = {
  c03: ['quadrant'],
  c04: ['planes'],
  c05: ['spine'],
  c08: ['brain'],
  c09: ['digestive'],
  c10: ['lung'],
  c11: ['heart'],
  c12: ['urinary'],
  c16: ['ear', 'eye'],
};

export function Figure({ name }) {
  const F = MAP[name];
  if (!F) return null;
  return (
    <figure className="figure">
      <F />
      <figcaption>{CAPTION[name]}</figcaption>
    </figure>
  );
}
