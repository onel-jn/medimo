import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { CAT } from '../lib/data.js';
import { hasTTS, speak } from '../lib/speech.js';
import { go, useRoute } from '../lib/router.js';
import { isDue, useStore } from '../lib/store.js';
import { ALL } from '../lib/data.js';

export function TopBar({ title, backTo, right, brand }) {
  return (
    <header className="topbar">
      {brand ? (
        <div className="brand">
          <span className="brand-mark">
            <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
              <path d="M13 8h6v5h5v6h-5v5h-6v-5H8v-6h5z" fill="#fff" />
            </svg>
          </span>
          메디모
        </div>
      ) : (
        <>
          <div className="topbar-side">
            <button className="icon-btn" onClick={() => go(backTo ?? '')} aria-label="뒤로">
              <Icon name="back" size={24} />
            </button>
          </div>
          <div className="topbar-title">{title}</div>
        </>
      )}
      {brand ? right : <div className="topbar-side end">{right}</div>}
    </header>
  );
}

export function SearchBtn() {
  return (
    <button className="icon-btn" onClick={() => go('search')} aria-label="용어 검색">
      <Icon name="search" />
    </button>
  );
}

const TABS = [
  { to: '', name: 'home', label: '홈' },
  { to: 'review', name: 'review', label: '복습' },
  { to: 'exam', name: 'exam', label: '모의고사' },
  { to: 'wrong', name: 'note', label: '오답노트' },
];

export function TabBar() {
  const [r] = useRoute();
  const s = useStore();
  const due = ALL.reduce((n, t) => n + (isDue(s, t.id) ? 1 : 0), 0);
  const wrong = Object.keys(s.wrong).length;
  const cur = r === 'ch' || r === 'settings' ? '' : r || '';
  return (
    <nav className="tabbar" aria-label="주요 메뉴">
      {TABS.map((t) => (
        <a key={t.name} href={`#/${t.to}`} className={'tab' + (cur === t.to ? ' is-active' : '')} aria-current={cur === t.to ? 'page' : undefined}>
          <Icon name={t.name} size={24} stroke={cur === t.to ? 2.3 : 1.9} />
          {t.label}
          {t.name === 'review' && due > 0 && <span className="dot">{due > 99 ? '99+' : due}</span>}
          {t.name === 'note' && wrong > 0 && <span className="dot">{wrong > 99 ? '99+' : wrong}</span>}
        </a>
      ))}
    </nav>
  );
}

export function CatBadge({ cat }) {
  return <span className={`badge tone-${CAT[cat].tone}`}>{CAT[cat].label}</span>;
}

export function StarBadge() {
  return (
    <span className="badge star" title="핵심 용어">
      <Icon name="star" size={11} fill stroke={0} /> 핵심
    </span>
  );
}

export function SpeakBtn({ text, size = 'sm', className = '' }) {
  if (!hasTTS || !text) return null;
  return (
    <button
      className={`icon-btn ${size} speak ${className}`}
      onClick={(e) => {
        e.stopPropagation();
        speak(text);
      }}
      aria-label={`${text} 발음 듣기`}
      title="발음 듣기"
    >
      <Icon name="speaker" size={size === 'sm' ? 19 : 22} />
    </button>
  );
}

export function Parts({ parts, showMeaning = true }) {
  if (!parts?.length) return null;
  return (
    <div className="parts">
      {parts.map((p, i) => (
        <span key={i} className={'part' + (p.m === '결합모음' ? ' vowel' : '')}>
          <b className="en">{p.p}</b>
          {showMeaning && <span>{p.m === '결합모음' ? '연결' : p.m}</span>}
        </span>
      ))}
    </div>
  );
}

export function Bar({ value, tone = '', thin }) {
  return (
    <div className={`bar ${tone} ${thin ? 'thin' : ''}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <i style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function Ring({ value, size = 156, stroke = 14, label, sub }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const color = value >= 80 ? 'var(--good)' : value >= 50 ? 'var(--accent)' : 'var(--bad)';
  return (
    <div className="result-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="var(--fill)" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value / 100)}
          style={{ transition: 'stroke-dashoffset .8s ease' }}
        />
      </svg>
      <div className="val">
        <div>
          <b>{label ?? value}</b>
          <span>{sub}</span>
        </div>
      </div>
    </div>
  );
}

export function Empty({ icon = 'book', title, children }) {
  return (
    <div className="empty">
      <div className="em-icon">
        <Icon name={icon} size={30} />
      </div>
      <b>{title}</b>
      {children}
    </div>
  );
}

let toastSet = null;
export const toast = (msg) => toastSet && toastSet(msg);
export function Toaster() {
  const [msg, setMsg] = useState(null);
  useEffect(() => {
    toastSet = setMsg;
    return () => (toastSet = null);
  }, []);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 2200);
    return () => clearTimeout(t);
  }, [msg]);
  return msg ? (
    <div className="toast" role="status">
      {msg}
    </div>
  ) : null;
}
