import { useEffect, useMemo, useState } from 'react';
import { CAT, CAT_ORDER, CH_BY_ID, CHAPTERS } from '../lib/data.js';
import { getState, isMastered, markStep, setLast, useStore } from '../lib/store.js';
import { pct } from '../lib/util.js';
import { go } from '../lib/router.js';
import { makeQuestions } from '../lib/quiz.js';
import Icon from '../components/Icon.jsx';
import { Bar, Empty, Parts, SpeakBtn, StarBadge, TopBar, toast } from '../components/ui.jsx';
import { FlashSession, Runner } from '../components/Session.jsx';
import { Figure, FIGS_BY_CH } from '../figures/Figures.jsx';
import { STEPS, stepDone } from './steps.js';

export default function Chapter({ id, mode }) {
  const ch = CH_BY_ID[id];
  useEffect(() => {
    if (ch && mode) setLast(ch.id);
    window.scrollTo(0, 0);
  }, [ch, mode]);
  if (!ch) {
    return (
      <>
        <TopBar title="단원" backTo="" />
        <main className="page">
          <Empty title="단원을 찾을 수 없어요" />
        </main>
      </>
    );
  }
  if (!mode) return <Overview ch={ch} />;
  if (mode === 'learn') return <Learn ch={ch} />;
  return <Practice ch={ch} mode={mode} key={mode} />;
}

function stepLabel(v) {
  if (v === true) return '완료';
  if (typeof v === 'number') return `최고 ${v}점`;
  return '';
}

function Overview({ ch }) {
  const s = useStore();
  const m = ch.terms.filter((t) => isMastered(s, t.id)).length;
  const st = s.steps[ch.id] || {};
  const nextStep = STEPS.find((k) => !stepDone(st[k.k])) || STEPS[0];
  const prev = CHAPTERS.find((c) => c.no === ch.no - 1);
  const next = CHAPTERS.find((c) => c.no === ch.no + 1);
  const counts = CAT_ORDER.map((c) => [c, ch.terms.filter((t) => t.cat === c).length]).filter(([, n]) => n);
  const figs = FIGS_BY_CH[ch.id] || [];

  return (
    <>
      <TopBar title={`${ch.no}단원`} backTo="" />
      <main className="page">
        <section className="hero">
          <div className="eyebrow">
            {ch.part} · {ch.en}
          </div>
          <h1>{ch.title}</h1>
          <p>
            {ch.terms.length}개 항목 · 외운 용어 {m}개
          </p>
          <div className="mt-12">
            <Bar value={pct(m, ch.terms.length)} tone="good" />
          </div>
          <button className="btn btn-primary btn-block mt-16" onClick={() => go(`ch/${ch.id}/${nextStep.k}`)}>
            {stepDone(st[nextStep.k]) ? '처음부터 다시' : `${STEPS.indexOf(nextStep) + 1}단계 · ${nextStep.n} 시작`}
          </button>
        </section>

        <div className="section-title">
          <h2>학습 단계</h2>
          <span>{STEPS.filter((k) => stepDone(st[k.k])).length} / {STEPS.length} 완료</span>
        </div>
        <div className="list">
          {STEPS.map((k, i) => {
            const v = st[k.k];
            const done = stepDone(v);
            const disabled = k.k === 'build' && ch.terms.filter((t) => t.buildable).length < 3;
            return (
              <button key={k.k} className="list-item" onClick={() => go(`ch/${ch.id}/${k.k}`)} disabled={disabled} style={disabled ? { opacity: 0.45 } : null}>
                <span className={'li-icon ' + (done ? 'done' : k === nextStep ? '' : 'muted')}>{done ? <Icon name="check" stroke={3} /> : i + 1}</span>
                <span className="li-body">
                  <span className="li-title">{k.n}</span>
                  <span className="li-sub" style={{ display: 'block' }}>
                    {disabled ? '이 단원은 조립할 용어가 적어요' : k.d}
                  </span>
                </span>
                {v !== undefined && <span className="small" style={{ color: done ? 'var(--good)' : 'var(--text-3)', fontWeight: 700 }}>{stepLabel(v)}</span>}
                <Icon name="next" size={18} className="muted" />
              </button>
            );
          })}
        </div>

        <div className="section-title">
          <h2>핵심 정리</h2>
        </div>
        <div className="card">
          <ul className="intro-list">
            {ch.intro.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
          {figs.map((f) => (
            <div key={f} className="mt-24">
              <Figure name={f} />
            </div>
          ))}
        </div>

        <div className="section-title">
          <h2>구성</h2>
        </div>
        <div className="row" style={{ flexWrap: 'wrap', gap: 6 }}>
          {counts.map(([c, n]) => (
            <span key={c} className={`badge tone-${CAT[c].tone}`} style={{ height: 28, padding: '0 10px', fontSize: 13 }}>
              {CAT[c].label} {n}
            </span>
          ))}
        </div>

        <div className="grid-2 mt-24">
          <button className="btn btn-gray btn-md" disabled={!prev} onClick={() => prev && go(`ch/${prev.id}`)}>
            <Icon name="back" size={18} /> 이전 단원
          </button>
          <button className="btn btn-gray btn-md" disabled={!next} onClick={() => next && go(`ch/${next.id}`)}>
            다음 단원 <Icon name="next" size={18} />
          </button>
        </div>
      </main>
    </>
  );
}

/* ───────── 1단계: 개념 학습 ───────── */
function Learn({ ch }) {
  const s = useStore();
  const [cat, setCat] = useState('all');
  const [hide, setHide] = useState(false);
  const [reveal, setReveal] = useState(() => new Set());
  const cats = CAT_ORDER.filter((c) => ch.terms.some((t) => t.cat === c));
  const list = cat === 'all' ? ch.terms : ch.terms.filter((t) => t.cat === cat);
  const groups = cats.filter((c) => cat === 'all' || c === cat).map((c) => [c, list.filter((t) => t.cat === c)]);

  return (
    <>
      <TopBar
        title="개념 학습"
        backTo={`ch/${ch.id}`}
        right={
          <button className="icon-btn" onClick={() => (setHide(!hide), setReveal(new Set()))} aria-pressed={hide} title={hide ? '뜻 보이기' : '뜻 가리기'} aria-label={hide ? '뜻 보이기' : '뜻 가리기'}>
            <Icon name={hide ? 'eye' : 'eyeOff'} />
          </button>
        }
      />
      <main className="page">
        <div className="chips" style={{ position: 'sticky', top: 56, zIndex: 5, background: 'var(--bg)', paddingTop: 4, paddingBottom: 10 }}>
          <button className={'chip ' + (cat === 'all' ? 'is-on' : '')} onClick={() => setCat('all')}>
            전체 <em>{ch.terms.length}</em>
          </button>
          {cats.map((c) => (
            <button key={c} className={'chip ' + (cat === c ? 'is-on' : '')} onClick={() => setCat(c)}>
              {CAT[c].label} <em>{ch.terms.filter((t) => t.cat === c).length}</em>
            </button>
          ))}
        </div>
        {hide && <p className="muted small" style={{ margin: '0 4px 10px' }}>뜻을 떠올린 뒤 항목을 눌러 확인해 보세요.</p>}
        <div className={hide ? 'hide-ko' : ''}>
          {groups.map(([c, items]) => (
            <section key={c}>
              {cat === 'all' && (
                <div className="section-title" style={{ marginTop: 18 }}>
                  <h2 style={{ fontSize: 16 }}>{CAT[c].label}</h2>
                  <span>{items.length}</span>
                </div>
              )}
              <div className="list">
                {items.map((t) => (
                  <div
                    key={t.id}
                    className={'term' + (isMastered(s, t.id) ? ' mastered' : '') + (reveal.has(t.id) ? ' reveal' : '')}
                    onClick={() => hide && setReveal((r) => new Set(r).add(t.id))}
                  >
                    <div className="term-head">
                      <span className="term-en en">{t.en}{t.eng && <span className="term-eng"> ({t.eng})</span>}</span>
                      <SpeakBtn text={t.en} />
                      <span className="spacer" />
                      {t.star && <StarBadge />}
                    </div>
                    <div className="term-ko">
                      {t.ko}
                      {t.cat === 'pl' && <span className="en muted"> → {t.an}</span>}
                    </div>
                    {t.cat === 'b' && t.an && <div className="term-note en">{t.an}</div>}
                    <Parts parts={t.parts} />
                    {t.note && <div className="term-note">{t.note}</div>}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
        <div className="bottom-cta">
          <button
            className="btn btn-primary btn-block"
            onClick={() => {
              markStep(ch.id, 'learn', true);
              toast('개념 학습 완료! 카드로 외워 볼까요?');
              go(`ch/${ch.id}/flash`);
            }}
          >
            다 읽었어요 · 카드 암기로
          </button>
        </div>
      </main>
    </>
  );
}

/* ───────── 2~6단계: 연습 ───────── */
const MODE_INFO = {
  flash: { title: '카드 암기', desc: '앞면을 보고 뜻을 떠올린 뒤 넘겨서 확인하세요. 모르는 카드는 곧 다시 나와요.' },
  quiz: { title: '객관식', desc: '용어 → 뜻, 뜻 → 용어, 구성요소 뜻 찾기 문제가 섞여 나와요. 해부 구조는 라틴어로 나와요.' },
  spell: { title: '철자 쓰기', desc: '한글 뜻을 보고 철자를 직접 쓰세요(해부 구조는 라틴어). 틀리면 한 번 따라 쓰며 익혀요.' },
  build: { title: '용어 조립', desc: '접두사·어근·접미사 조각을 순서대로 골라 용어를 완성하세요.' },
  test: { title: '단원 평가', desc: '객관식·쓰기·조립이 섞인 20문항이에요. 힌트 없이 80점 이상이면 통과!' },
};

function Practice({ ch, mode }) {
  const info = MODE_INFO[mode];
  const eligible = useMemo(() => {
    if (mode === 'build') return ch.terms.filter((t) => t.buildable);
    if (mode === 'spell') return ch.terms.filter((t) => t.cat !== 'c');
    return ch.terms;
  }, [ch, mode]);
  const cats = CAT_ORDER.filter((c) => eligible.some((t) => t.cat === c));
  const [sel, setSel] = useState(() => new Set(cats));
  const [count, setCount] = useState(mode === 'flash' ? 20 : 15);
  const [weakFirst, setWeakFirst] = useState(true);
  const [session, setSession] = useState(null);
  const idx = STEPS.findIndex((k) => k.k === mode);
  const nextStep = STEPS[idx + 1];

  if (!info) return null;

  const allOn = sel.size === cats.length;
  const pool = eligible.filter((t) => sel.has(t.cat));
  const start = () => {
    if (mode === 'test') {
      setSession({ qs: makeQuestions('test', ch.terms.filter((t) => t.cat !== 'c'), 20), n: Date.now() });
      return;
    }
    let items = pool;
    if (weakFirst) {
      const srs = getState().srs;
      items = [...pool].sort((a, b) => (srs[a.id]?.b ?? -1) - (srs[b.id]?.b ?? -1) || Math.random() - 0.5);
      items = items.slice(0, count === 0 ? items.length : count);
    } else if (count) items = [...pool].sort(() => Math.random() - 0.5).slice(0, count);
    if (mode === 'flash') setSession({ items, n: Date.now() });
    else setSession({ qs: makeQuestions(mode, items, items.length), n: Date.now() });
  };
  const exit = () => setSession(null);
  const nextBtn = nextStep ? (
    <button className="btn btn-soft btn-block" onClick={() => go(`ch/${ch.id}/${nextStep.k}`)}>
      다음 단계 · {nextStep.n}
    </button>
  ) : (
    CHAPTERS.find((c) => c.no === ch.no + 1) && (
      <button className="btn btn-soft btn-block" onClick={() => go(`ch/${CHAPTERS.find((c) => c.no === ch.no + 1).id}`)}>
        다음 단원으로
      </button>
    )
  );

  return (
    <>
      <TopBar title={`${idx + 1}. ${info.title}`} backTo={`ch/${ch.id}`} />
      <main className="page no-tab">
        {session ? (
          mode === 'flash' ? (
            <FlashDone ch={ch} session={session} onExit={exit} nextBtn={nextBtn} restart={start} />
          ) : (
            <Runner
              key={session.n}
              questions={session.qs}
              mode={mode === 'test' ? 'test' : 'practice'}
              onExit={exit}
              onFinish={(score) => markStep(ch.id, mode, score)}
              resultExtra={nextBtn}
            />
          )
        ) : (
          <div className="stack">
            <div className="card">
              <div className="row">
                <span className="li-icon">
                  <Icon name={STEPS[idx].icon} />
                </span>
                <div>
                  <div className="h3">{info.title}</div>
                  <div className="muted small">{ch.no}. {ch.title}</div>
                </div>
              </div>
              <p className="sub mt-12" style={{ marginBottom: 0 }}>{info.desc}</p>
            </div>

            {mode !== 'test' && (
              <>
                <div className="card">
                  <div className="h3" style={{ fontSize: 15 }}>범위</div>
                  <div className="row mt-12" style={{ flexWrap: 'wrap', gap: 8 }}>
                    <button className={'chip ' + (allOn ? 'is-on' : '')} onClick={() => setSel(new Set(cats))}>
                      전체
                    </button>
                    {cats.map((c) => (
                      <button
                        key={c}
                        className={'chip ' + (!allOn && sel.has(c) ? 'is-on' : '')}
                        onClick={() => {
                          // 전체 상태에서 누르면 그 분류만, 이후엔 여러 개 추가·해제 (모두 해제되면 전체로)
                          if (allOn) return setSel(new Set([c]));
                          const n = new Set(sel);
                          n.has(c) ? n.delete(c) : n.add(c);
                          setSel(n.size ? n : new Set(cats));
                        }}
                      >
                        {CAT[c].label} <em>{eligible.filter((t) => t.cat === c).length}</em>
                      </button>
                    ))}
                  </div>
                  <div className="h3 mt-24" style={{ fontSize: 15 }}>문항 수</div>
                  <div className="seg mt-12">
                    {[10, 15, 20, 30, 0].map((n) => (
                      <button key={n} className={count === n ? 'is-on' : ''} onClick={() => setCount(n)}>
                        {n === 0 ? `전체 ${pool.length}` : n}
                      </button>
                    ))}
                  </div>
                  <button className="row mt-24" style={{ width: '100%' }} onClick={() => setWeakFirst(!weakFirst)} aria-pressed={weakFirst}>
                    <span style={{ flex: 1, textAlign: 'left' }}>
                      <b style={{ fontSize: 15 }}>약한 용어 먼저</b>
                      <span className="muted small" style={{ display: 'block' }}>처음 보거나 자주 틀린 것부터 나와요</span>
                    </span>
                    <span className={'switch ' + (weakFirst ? 'is-on' : '')} />
                  </button>
                </div>
              </>
            )}
            {mode === 'test' && (
              <div className="grid-3">
                <div className="stat"><b>20</b><span>문항</span></div>
                <div className="stat"><b>80</b><span>통과 점수</span></div>
                <div className="stat"><b>{getState().steps[ch.id]?.test ?? '-'}</b><span>최고 점수</span></div>
              </div>
            )}
            <div className="bottom-cta">
              <button className="btn btn-primary btn-block" onClick={start} disabled={mode !== 'test' && pool.length === 0}>
                시작하기 {mode !== 'test' && `· ${count === 0 ? pool.length : Math.min(count, pool.length)}${mode === 'flash' ? '장' : '문제'}`}
              </button>
            </div>
          </div>
        )}
      </main>
    </>
  );
}

function FlashDone({ ch, session, onExit, nextBtn, restart }) {
  const [finished, setFinished] = useState(false);
  return (
    <>
      <FlashSession
        key={session.n}
        items={session.items}
        onExit={onExit}
        onFinish={() => {
          markStep(ch.id, 'flash', true);
          setFinished(true);
        }}
      />
      {finished && (
        <div className="stack mt-16">
          {nextBtn}
          <button className="btn btn-gray btn-block" onClick={restart}>
            다시 하기
          </button>
        </div>
      )}
    </>
  );
}
