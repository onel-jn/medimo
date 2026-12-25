import { ALL, CHAPTERS, CH_BY_ID, PART_GROUPS } from '../lib/data.js';
import { isDue, isMastered, isSeen, setSetting, streak, useStore } from '../lib/store.js';
import { pct } from '../lib/util.js';
import { go } from '../lib/router.js';
import Icon from '../components/Icon.jsx';
import { TopBar, SearchBtn } from '../components/ui.jsx';
import { STEPS, stepDone } from './steps.js';
import { useIsDark } from '../lib/theme.js';

export function ThemeToggle() {
  const dark = useIsDark();
  return (
    <button
      className="icon-btn"
      aria-label={dark ? '밝은 모드로' : '어두운 모드로'}
      title={dark ? '밝은 모드' : '어두운 모드'}
      onClick={() => setSetting('theme', dark ? 'light' : 'dark')}
    >
      <Icon name={dark ? 'sun' : 'moon'} />
    </button>
  );
}

export default function Home() {
  const s = useStore();
  const seen = ALL.filter((t) => isSeen(s, t.id)).length;
  const mastered = ALL.filter((t) => isMastered(s, t.id)).length;
  const due = ALL.filter((t) => isDue(s, t.id)).length;
  const st = streak(s);
  const lastSteps = s.last ? s.steps[s.last] : null;
  const lastCh = CH_BY_ID[s.last] && lastSteps && Object.keys(lastSteps).length && !STEPS.every((k) => stepDone(s.steps[s.last]?.[k.k])) ? CH_BY_ID[s.last] : null;
  const nextCh = lastCh || CHAPTERS.find((c) => !STEPS.every((k) => stepDone(s.steps[c.id]?.[k.k]))) || CHAPTERS[0];

  return (
    <>
      <TopBar
        brand
        right={
          <div className="row" style={{ gap: 0 }}>
            <SearchBtn />
            <ThemeToggle />
            <button className="icon-btn" onClick={() => go('settings')} aria-label="설정">
              <Icon name="settings" />
            </button>
          </div>
        }
      />
      <main className="page">
        <section className="hero">
          <div className="eyebrow">{st > 0 ? `🔥 ${st}일째 공부 중` : '오늘의 의학용어'}</div>
          <h1>
            외우고, 쓰고, 맞히며
            <br />
            확실하게 익혀요
          </h1>
          <p>전체 {ALL.length.toLocaleString()}개 항목 · {CHAPTERS.length}개 단원</p>
          <div className="stack mt-16" style={{ gap: 8 }}>
            {due > 0 ? (
              <button className="btn btn-primary btn-block" onClick={() => go('review')}>
                오늘 복습할 용어 {due}개
              </button>
            ) : null}
            <button className={'btn btn-block ' + (due > 0 ? 'btn-soft' : 'btn-primary')} onClick={() => go(`ch/${nextCh.id}`)}>
              {lastCh ? '이어서 학습' : Object.keys(s.steps).length ? '다음 학습' : '학습 시작'} · {nextCh.no}. {nextCh.title}
            </button>
          </div>
        </section>

        <div className="grid-3 mt-12">
          <div className="stat">
            <b>{seen}</b>
            <span>학습한 용어</span>
          </div>
          <div className="stat">
            <b style={{ color: 'var(--good)' }}>{mastered}</b>
            <span>외운 용어</span>
          </div>
          <div className="stat">
            <b style={{ color: due ? 'var(--accent)' : undefined }}>{due}</b>
            <span>오늘 복습</span>
          </div>
        </div>

        <div className="card mt-12 tight">
          <div className="row">
            <b className="h3" style={{ fontSize: 15 }}>6단계 학습법</b>
            <span className="spacer" />
            <span className="muted small">단원마다 순서대로</span>
          </div>
          <div className="row mt-12" style={{ gap: 6, flexWrap: 'wrap' }}>
            {STEPS.map((k, i) => (
              <span key={k.k} className="badge tone-blue" style={{ height: 26 }}>
                {i + 1} {k.n}
              </span>
            ))}
          </div>
        </div>

        {PART_GROUPS.map((g) => (
          <section key={g}>
            <div className="section-title">
              <h2>{g === '기초' ? '기초 다지기' : g === '계통' ? '계통별 용어' : '보강 단원'}</h2>
              <span>{g === '보강' ? '교재 범위 추가' : `${CHAPTERS.filter((c) => c.part === g).length}개 단원`}</span>
            </div>
            <div className="stack" style={{ gap: 10 }}>
              {CHAPTERS.filter((c) => c.part === g).map((c) => {
                const m = c.terms.filter((t) => isMastered(s, t.id)).length;
                const p = pct(m, c.terms.length);
                const done = STEPS.filter((k) => stepDone(s.steps[c.id]?.[k.k])).length;
                const all = done === STEPS.length;
                return (
                  <a key={c.id} href={`#/ch/${c.id}`} className="card card-press tight">
                    <div className="ch-card">
                      <div className={'ch-no ' + (all ? 'done' : s.last === c.id ? 'active' : '')}>{all ? <Icon name="check" stroke={3} /> : c.no}</div>
                      <div className="ch-body">
                        <div className="ch-title">{c.title}</div>
                        <div className="ch-meta">
                          {c.terms.length}개 · 외움 {p}%
                        </div>
                        <div className="steps-dots">
                          {STEPS.map((k) => (
                            <i key={k.k} className={stepDone(s.steps[c.id]?.[k.k]) ? 'on' : ''} />
                          ))}
                        </div>
                      </div>
                      <Icon name="next" size={20} className="muted" />
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        ))}
        <p className="muted small mt-24" style={{ textAlign: 'center' }}>
          학습 기록은 이 기기의 브라우저에 저장돼요.
        </p>
      </main>
    </>
  );
}
