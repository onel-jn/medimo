import { useMemo, useRef, useState } from 'react';
import { ALL, BY_ID, CAT, CHAPTERS, CH_BY_ID } from '../lib/data.js';
import { addExam, exportData, importData, isDue, removeWrong, resetAll, setSetting, useStore } from '../lib/store.js';
import { norm } from '../lib/util.js';
import { go } from '../lib/router.js';
import { hasTTS, speak } from '../lib/speech.js';
import { makeQuestions } from '../lib/quiz.js';
import Icon from '../components/Icon.jsx';
import { CatBadge, Empty, Parts, SpeakBtn, SearchBtn, StarBadge, TopBar, toast } from '../components/ui.jsx';
import { FlashSession, Runner } from '../components/Session.jsx';
import { ThemeToggle } from './Home.jsx';

/* ───────── 오늘의 복습 (간격 반복) ───────── */
export function Review() {
  const s = useStore();
  const [session, setSession] = useState(null);
  const due = useMemo(() => ALL.filter((t) => isDue(s, t.id)), [s]);
  return (
    <>
      <TopBar title="오늘의 복습" backTo="" right={<div className="row" style={{ gap: 0 }}><SearchBtn /><ThemeToggle /></div>} />
      <main className="page">
        {session ? (
          <>
            <FlashSession key={session.n} items={session.items} onExit={() => setSession(null)} onFinish={() => {}} />
            <button className="btn btn-gray btn-block mt-16" onClick={() => setSession(null)}>
              복습 목록으로
            </button>
          </>
        ) : due.length === 0 ? (
          <Empty icon="check" title="오늘 복습할 용어가 없어요">
            새 단원을 공부하면 잊어버릴 때쯤 여기에 다시 나와요.
            <div className="mt-16">
              <button className="btn btn-primary btn-md" onClick={() => go('')}>
                단원 고르기
              </button>
            </div>
          </Empty>
        ) : (
          <div className="stack">
            <section className="hero">
              <div className="eyebrow">간격 반복 학습</div>
              <h1>오늘 {due.length}개를 복습할 차례예요</h1>
              <p>잊기 직전에 다시 보면 오래 기억해요. 알면 간격이 1 → 2 → 4 → 7 → 15 → 30일로 늘어나요.</p>
              <button className="btn btn-primary btn-block mt-16" onClick={() => setSession({ items: due.slice(0, 50), n: Date.now() })}>
                카드로 복습 시작 {due.length > 50 ? '(50장씩)' : ''}
              </button>
            </section>
            <div className="section-title">
              <h2>단원별</h2>
            </div>
            <div className="list">
              {CHAPTERS.map((c) => [c, due.filter((t) => t.ch === c.id)])
                .filter(([, l]) => l.length)
                .map(([c, l]) => (
                  <button key={c.id} className="list-item" onClick={() => setSession({ items: l, n: Date.now() })}>
                    <span className="li-icon">{c.no}</span>
                    <span className="li-body">
                      <span className="li-title">{c.title}</span>
                    </span>
                    <b style={{ color: 'var(--accent)' }}>{l.length}</b>
                    <Icon name="next" size={18} className="muted" />
                  </button>
                ))}
            </div>
          </div>
        )}
      </main>
    </>
  );
}

/* ───────── 오답노트 ───────── */
export function Wrong() {
  const s = useStore();
  const [session, setSession] = useState(null);
  const items = Object.entries(s.wrong)
    .map(([id, n]) => ({ t: BY_ID[id], n }))
    .filter((x) => x.t)
    .sort((a, b) => b.n - a.n);
  return (
    <>
      <TopBar title="오답노트" backTo="" right={<div className="row" style={{ gap: 0 }}><SearchBtn /><ThemeToggle /></div>} />
      <main className={'page ' + (session ? 'no-tab' : '')}>
        {session ? (
          session.type === 'flash' ? (
            <>
              <FlashSession key={session.n} items={session.items} onExit={() => setSession(null)} />
              <button className="btn btn-gray btn-block mt-16" onClick={() => setSession(null)}>오답노트로</button>
            </>
          ) : (
            <Runner key={session.n} questions={session.qs} wrongMode onExit={() => setSession(null)} resultExtra={<button className="btn btn-soft btn-block" onClick={() => setSession(null)}>오답노트로</button>} />
          )
        ) : items.length === 0 ? (
          <Empty icon="note" title="틀린 문제가 없어요">
            퀴즈·쓰기·조립에서 틀린 용어가 자동으로 모여요.
          </Empty>
        ) : (
          <div className="stack">
            <section className="hero">
              <div className="eyebrow">틀린 용어 {items.length}개</div>
              <h1>틀린 건 다시 풀어서 지워요</h1>
              <p>오답 퀴즈에서 맞히면 오답노트에서 빠져요.</p>
              <div className="grid-2 mt-16">
                <button className="btn btn-primary" onClick={() => setSession({ type: 'quiz', qs: makeQuestions('test', items.map((x) => x.t), 20), n: Date.now() })}>
                  오답 퀴즈
                </button>
                <button className="btn btn-soft" onClick={() => setSession({ type: 'flash', items: items.map((x) => x.t), n: Date.now() })}>
                  카드 복습
                </button>
              </div>
            </section>
            <div className="list">
              {items.map(({ t, n }) => (
                <div key={t.id} className="term">
                  <div className="term-head">
                    <span className="term-en en">{t.en}{t.eng && <span className="term-eng"> ({t.eng})</span>}</span>
                    <SpeakBtn text={t.en} />
                    <span className="spacer" />
                    <span className="badge tone-red">{n}회</span>
                    <button className="icon-btn sm" onClick={() => removeWrong(t.id)} aria-label={`${t.en} 오답노트에서 삭제`}>
                      <Icon name="trash" size={17} />
                    </button>
                  </div>
                  <div className="term-ko">{t.cat === 'pl' ? `${t.ko} → ${t.an}` : t.ko}</div>
                  <div className="term-note">
                    {CH_BY_ID[t.ch].no}. {CH_BY_ID[t.ch].title} · {CAT[t.cat].label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </>
  );
}

/* ───────── 모의고사 ───────── */
export function Exam() {
  const s = useStore();
  const [sel, setSel] = useState(() => new Set(CHAPTERS.map((c) => c.id)));
  const [count, setCount] = useState(30);
  const [session, setSession] = useState(null);
  const pool = ALL.filter((t) => sel.has(t.ch) && t.cat !== 'c');
  const start = () => setSession({ qs: makeQuestions('test', pool, count), n: Date.now(), at: Date.now() });
  return (
    <>
      <TopBar title="모의고사" backTo="" right={<div className="row" style={{ gap: 0 }}><SearchBtn /><ThemeToggle /></div>} />
      <main className={'page ' + (session ? 'no-tab' : '')}>
        {session ? (
          <Runner
            key={session.n}
            questions={session.qs}
            mode="test"
            onExit={() => setSession(null)}
            onFinish={(score, res) =>
              addExam({ at: Date.now(), score, total: res.length, chapters: sel.size, sec: Math.round((Date.now() - session.at) / 1000) })
            }
            resultExtra={<button className="btn btn-soft btn-block" onClick={() => setSession(null)}>모의고사 설정으로</button>}
          />
        ) : (
          <div className="stack">
            <section className="hero">
              <div className="eyebrow">실전 대비</div>
              <h1>여러 단원을 섞어서 풀어요</h1>
              <p>객관식 · 철자 쓰기 · 용어 조립이 섞여 나오고 힌트는 없어요.</p>
            </section>
            <div className="card">
              <div className="row">
                <b className="h3" style={{ fontSize: 15 }}>단원 선택</b>
                <span className="spacer" />
                <button className="btn btn-gray btn-sm" onClick={() => setSel(new Set(sel.size === CHAPTERS.length ? [] : CHAPTERS.map((c) => c.id)))}>
                  {sel.size === CHAPTERS.length ? '전체 해제' : '전체 선택'}
                </button>
              </div>
              <div className="row mt-12" style={{ flexWrap: 'wrap', gap: 8 }}>
                {CHAPTERS.map((c) => (
                  <button
                    key={c.id}
                    className={'chip ' + (sel.has(c.id) ? 'is-on' : '')}
                    onClick={() => {
                      const n = new Set(sel);
                      n.has(c.id) ? n.delete(c.id) : n.add(c.id);
                      setSel(n);
                    }}
                  >
                    {c.no}. {c.title.replace(/\s*\(.*\)/, '')}
                  </button>
                ))}
              </div>
              <div className="h3 mt-24" style={{ fontSize: 15 }}>문항 수</div>
              <div className="seg mt-12">
                {[20, 30, 50, 100].map((n) => (
                  <button key={n} className={count === n ? 'is-on' : ''} onClick={() => setCount(n)}>
                    {n}
                  </button>
                ))}
              </div>
            </div>
            {s.exams.length > 0 && (
              <>
                <div className="section-title">
                  <h2>최근 기록</h2>
                </div>
                <div className="list">
                  {s.exams.slice(0, 5).map((e, i) => (
                    <div key={i} className="list-item">
                      <span className={'li-icon ' + (e.score >= 80 ? 'done' : 'muted')}>{e.score}</span>
                      <span className="li-body">
                        <span className="li-title">{e.total}문항 · {e.chapters}개 단원</span>
                        <span className="li-sub" style={{ display: 'block' }}>
                          {new Date(e.at).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          {e.sec ? ` · ${Math.floor(e.sec / 60)}분 ${e.sec % 60}초` : ''}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
            <div className="bottom-cta">
              <button className="btn btn-primary btn-block" onClick={start} disabled={pool.length < 4}>
                {Math.min(count, pool.length)}문항 시작하기
              </button>
            </div>
          </div>
        )}
      </main>
    </>
  );
}

/* ───────── 검색 ───────── */
export function Search() {
  const [q, setQ] = useState('');
  const results = useMemo(() => {
    const k = q.trim().toLowerCase();
    if (!k) return [];
    const nk = norm(k);
    const score = (t) => {
      const en = t.en.toLowerCase();
      if (norm(en) === nk || norm(t.eng || '') === nk || t.ko === k) return 0;
      if (en.startsWith(k) || t.ko.startsWith(k)) return 1;
      return 2;
    };
    return ALL.filter(
      (t) => t.en.toLowerCase().includes(k) || (t.eng || '').toLowerCase().includes(k) || (nk && norm(t.en).includes(nk)) || t.ko.includes(k) || t.an.toLowerCase().includes(k) || t.note.includes(k)
    )
      .sort((a, b) => score(a) - score(b))
      .slice(0, 80);
  }, [q]);
  return (
    <>
      <TopBar title="용어 검색" backTo="" right={<ThemeToggle />} />
      <main className="page">
        <label className="search-box">
          <Icon name="search" size={20} className="muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="용어·영어·한글로 검색 (예: itis, ren, 콩팥)" autoFocus aria-label="검색어" />
          {q && (
            <button className="icon-btn sm" onClick={() => setQ('')} aria-label="지우기">
              <Icon name="close" size={18} />
            </button>
          )}
        </label>
        {q && <p className="muted small" style={{ margin: '14px 4px 10px' }}>{results.length === 80 ? '80개 이상' : `${results.length}개`} 찾았어요</p>}
        {!q && (
          <Empty icon="search" title="무엇이든 찾아보세요">
            접두사·어근·접미사부터 질환명, 약어까지 {ALL.length.toLocaleString()}개 항목을 검색할 수 있어요.
          </Empty>
        )}
        {results.length > 0 && (
          <div className="list">
            {results.map((t) => (
              <div key={t.id} className="term">
                <div className="term-head">
                  <span className="term-en en">{t.en}{t.eng && <span className="term-eng"> ({t.eng})</span>}</span>
                  <SpeakBtn text={t.en} />
                  <span className="spacer" />
                  {t.star && <StarBadge />}
                  <CatBadge cat={t.cat} />
                </div>
                <div className="term-ko">
                  {t.ko}
                  {t.cat === 'pl' && <span className="en muted"> → {t.an}</span>}
                </div>
                {t.cat === 'b' && t.an && <div className="term-note en">{t.an}</div>}
                <Parts parts={t.parts} />
                {t.note && <div className="term-note">{t.note}</div>}
                <a className="term-note" href={`#/ch/${t.ch}`} style={{ display: 'inline-block', color: 'var(--accent)', fontWeight: 600 }}>
                  {CH_BY_ID[t.ch].no}. {CH_BY_ID[t.ch].title} →
                </a>
              </div>
            ))}
          </div>
        )}
        {q && results.length === 0 && <Empty icon="search" title="검색 결과가 없어요">철자를 확인하거나 한글로 검색해 보세요.</Empty>}
      </main>
    </>
  );
}

/* ───────── 설정 ───────── */
export function Settings() {
  const s = useStore();
  const fileRef = useRef(null);
  const set = s.settings;
  return (
    <>
      <TopBar title="설정" backTo="" />
      <main className="page">
        <div className="section-title" style={{ marginTop: 8 }}>
          <h2>화면</h2>
        </div>
        <div className="card">
          <b style={{ fontSize: 15 }}>테마</b>
          <div className="seg mt-12">
            {[
              ['auto', '시스템'],
              ['light', '밝게'],
              ['dark', '어둡게'],
            ].map(([k, l]) => (
              <button key={k} className={set.theme === k ? 'is-on' : ''} onClick={() => setSetting('theme', k)}>
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="section-title">
          <h2>철자 쓰기</h2>
        </div>
        <div className="card">
          <b style={{ fontSize: 15 }}>입력 방식</b>
          <div className="seg mt-12">
            {[
              ['type', '키보드'],
              ['hand', '손글씨'],
            ].map(([k, l]) => (
              <button key={k} className={(set.spellInput || 'type') === k ? 'is-on' : ''} onClick={() => setSetting('spellInput', k)}>
                {l}
              </button>
            ))}
          </div>
          <p className="muted small mt-12" style={{ margin: '12px 0 0' }}>
            {set.spellInput === 'hand'
              ? '손가락이나 펜으로 쓰고 잠시 멈추면 읽어요. 정답이면 바로 맞았다고 알려주고, 틀린 철자는 쓴 그대로 채점해요. 인식을 위해 획 좌표만 Google 필기 인식으로 보내며, 인터넷 연결이 필요해요.'
              : '키보드로 철자를 입력해요.'}
          </p>
        </div>

        <div className="section-title">
          <h2>발음</h2>
          {!hasTTS && <span>이 브라우저는 음성을 지원하지 않아요</span>}
        </div>
        <div className="card stack" style={{ gap: 20 }}>
          <button className="row" style={{ width: '100%' }} onClick={() => setSetting('autoSpeak', !set.autoSpeak)} aria-pressed={set.autoSpeak} disabled={!hasTTS}>
            <span style={{ flex: 1, textAlign: 'left' }}>
              <b style={{ fontSize: 15 }}>자동으로 읽어주기</b>
              <span className="muted small" style={{ display: 'block' }}>카드·문제에 용어가 나오면 바로 발음해요</span>
            </span>
            <span className={'switch ' + (set.autoSpeak ? 'is-on' : '')} />
          </button>
          <div>
            <div className="row">
              <b style={{ fontSize: 15 }}>읽기 속도</b>
              <span className="spacer" />
              <button className="btn btn-gray btn-sm" onClick={() => speak('cardiology')} disabled={!hasTTS}>
                <Icon name="speaker" size={16} /> 들어보기
              </button>
            </div>
            <div className="seg mt-12">
              {[
                [0.7, '느리게'],
                [0.9, '보통'],
                [1.1, '빠르게'],
              ].map(([v, l]) => (
                <button key={v} className={set.rate === v ? 'is-on' : ''} onClick={() => setSetting('rate', v)}>
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="section-title">
          <h2>학습 기록</h2>
        </div>
        <div className="list">
          <button
            className="list-item"
            onClick={() => {
              const blob = new Blob([exportData()], { type: 'application/json' });
              const a = document.createElement('a');
              a.href = URL.createObjectURL(blob);
              a.download = `의학용어-학습기록-${new Date().toISOString().slice(0, 10)}.json`;
              a.click();
              URL.revokeObjectURL(a.href);
            }}
          >
            <span className="li-icon muted"><Icon name="download" /></span>
            <span className="li-body"><span className="li-title">기록 내보내기</span><span className="li-sub" style={{ display: 'block' }}>다른 기기로 옮길 때 사용해요</span></span>
          </button>
          <button className="list-item" onClick={() => fileRef.current?.click()}>
            <span className="li-icon muted"><Icon name="upload" /></span>
            <span className="li-body"><span className="li-title">기록 가져오기</span><span className="li-sub" style={{ display: 'block' }}>내보낸 JSON 파일을 불러와요</span></span>
          </button>
          <button
            className="list-item"
            onClick={() => {
              if (window.confirm('모든 학습 기록(진도, 복습 일정, 오답노트)을 지울까요? 되돌릴 수 없어요.')) {
                resetAll();
                toast('학습 기록을 초기화했어요');
              }
            }}
          >
            <span className="li-icon" style={{ background: 'var(--bad-weak)', color: 'var(--bad)' }}><Icon name="trash" /></span>
            <span className="li-body"><span className="li-title" style={{ color: 'var(--bad)' }}>기록 초기화</span></span>
          </button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          hidden
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            try {
              importData(await f.text());
              toast('학습 기록을 불러왔어요');
            } catch (err) {
              toast('불러오지 못했어요: ' + err.message);
            }
            e.target.value = '';
          }}
        />
        <p className="muted small mt-24" style={{ textAlign: 'center', lineHeight: 1.7 }}>
          용어는 대한의사협회 의학용어(새 용어)를 기준으로, 괄호 안에 옛 용어를 함께 적었어요.
          <br />
          그림은 학습용으로 직접 그린 단순화 도식이에요.
        </p>
      </main>
    </>
  );
}
