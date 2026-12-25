import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { Bar, CatBadge, Parts, Ring, SpeakBtn, StarBadge } from './ui.jsx';
import HandPad from './HandPad.jsx';
import { gradeCard, getState, recordAnswer, setSetting, useStore } from '../lib/store.js';
import { recognize } from '../lib/handwriting.js';
import { speak } from '../lib/speech.js';
import { diff, pct, shuffle, useKey } from '../lib/util.js';
import { isCorrectSpell, makeBuild, makeMC, makeSpell } from '../lib/quiz.js';

const autoSay = (text) => getState().settings.autoSpeak && speak(text);

function SessHead({ i, n, onExit }) {
  return (
    <div className="sess-head">
      {onExit && (
        <button className="icon-btn sm" onClick={onExit} aria-label="그만하기">
          <Icon name="close" size={20} />
        </button>
      )}
      <Bar value={pct(i, n)} />
      <span className="sess-count">
        {Math.min(i + 1, n)} / {n}
      </span>
    </div>
  );
}

function TermDetail({ t }) {
  return (
    <div className="detail">
      <div className="row" style={{ gap: 4 }}>
        <b className="en" style={{ fontSize: 16 }}>
          {t.en}
          {t.eng && <span className="term-eng"> ({t.eng})</span>}
        </b>
        <SpeakBtn text={t.cat === 'pl' ? t.an : t.en} />
      </div>
      <div>
        {t.ko}
        {t.cat === 'b' && t.an && <span className="muted en"> · {t.an}</span>}
        {t.cat === 'pl' && <span className="muted en"> · 복수형 {t.an}</span>}
      </div>
      <Parts parts={t.parts} />
      {t.note && <div className="term-note">{t.note}</div>}
    </div>
  );
}

function Feedback({ ok, t, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    // 하단 버튼에 가리지 않도록 해설이 보이게 스크롤
    if (r.bottom > window.innerHeight - 110) window.scrollBy({ top: r.bottom - window.innerHeight + 120, behavior: 'smooth' });
  }, []);
  return (
    <div ref={ref} className={`feedback ${ok ? 'good' : 'bad'}`} aria-live="polite">
      <div className="feedback-title">
        <Icon name={ok ? 'check' : 'x'} size={20} stroke={2.6} />
        {ok ? '정답이에요' : '아쉬워요'}
      </div>
      {children}
      <TermDetail t={t} />
    </div>
  );
}

/* ───────── 플래시카드 ───────── */
export function FlashSession({ items, onFinish, onExit }) {
  const [queue, setQueue] = useState(() => [...items].sort((a, b) => (getState().srs[a.id]?.b || 0) - (getState().srs[b.id]?.b || 0) || Math.random() - 0.5));
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const [dir, setDir] = useState('en');
  const [tally, setTally] = useState({ 0: 0, 1: 0, 2: 0 });
  const requeued = useRef(new Set());
  const t = queue[i];
  const done = i >= queue.length;

  useEffect(() => {
    if (t && dir === 'en') autoSay(t.en);
  }, [t, dir]);

  const flip = () => {
    if (!open && t) {
      setOpen(true);
      if (dir === 'ko') autoSay(t.en);
    }
  };
  const grade = (lv) => {
    if (!open || !t) return;
    gradeCard(t.id, lv);
    setTally((x) => ({ ...x, [lv]: x[lv] + 1 }));
    if (lv === 0 && !requeued.current.has(t.id)) {
      requeued.current.add(t.id);
      setQueue((q) => {
        const n = q.slice();
        n.splice(Math.min(q.length, i + 4), 0, t);
        return n;
      });
    }
    setOpen(false);
    setI((x) => x + 1);
  };

  useKey(
    (e) => {
      if (done) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!open) flip();
        else grade(2);
      } else if (open && ['1', '2', '3'].includes(e.key)) grade(Number(e.key) - 1);
    },
    [open, t, done, i]
  );

  useEffect(() => {
    if (done) onFinish?.(tally);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  if (done) {
    const total = tally[0] + tally[1] + tally[2];
    return (
      <div className="stack" style={{ textAlign: 'center' }}>
        <div className="q-card">
          <Ring value={pct(tally[2], total)} sub="바로 앎" />
          <h2 className="h2 mt-16">카드 {items.length}장을 모두 봤어요</h2>
          <p className="sub">헷갈린 카드는 복습 일정에 맞춰 다시 나와요.</p>
          <div className="grid-3 mt-16">
            <div className="stat"><b style={{ color: 'var(--good)' }}>{tally[2]}</b><span>알아요</span></div>
            <div className="stat"><b style={{ color: 'var(--warn)' }}>{tally[1]}</b><span>헷갈려요</span></div>
            <div className="stat"><b style={{ color: 'var(--bad)' }}>{tally[0]}</b><span>몰라요</span></div>
          </div>
        </div>
      </div>
    );
  }

  const front = dir === 'en' ? t.en : t.ko;
  return (
    <div>
      <SessHead i={i} n={queue.length} onExit={onExit} />
      <div className="row" style={{ justifyContent: 'flex-end', marginBottom: 10 }}>
        <div className="seg" style={{ width: 160 }}>
          <button className={dir === 'en' ? 'is-on' : ''} onClick={() => (setDir('en'), setOpen(false))}>용어 → 뜻</button>
          <button className={dir === 'ko' ? 'is-on' : ''} onClick={() => (setDir('ko'), setOpen(false))}>뜻 → 용어</button>
        </div>
      </div>
      <div className="q-card flash" onClick={flip} role="button" tabIndex={0} aria-label="카드 뒤집기">
        <div className="q-meta">
          <CatBadge cat={t.cat} />
          {t.star && <StarBadge />}
        </div>
        {dir === 'en' && <SpeakBtn text={t.en} size="md" className="speak-float" />}
        <div className={'q-prompt ' + (dir === 'en' ? 'en' : 'ko')}>{front}</div>
        {dir === 'en' && t.eng && <div className="muted en small mt-8">{t.eng}</div>}
        {t.cat === 'pl' && dir === 'en' && <div className="muted small mt-8">복수형은?</div>}
        {open ? (
          <div className="answer">
            <div className="row" style={{ justifyContent: 'center', gap: 2 }}>
              <div className={'ans-main ' + (dir === 'ko' ? 'en' : '')}>{t.cat === 'pl' && dir === 'en' ? t.an : dir === 'en' ? t.ko : t.en}</div>
              {dir === 'ko' && <SpeakBtn text={t.en} />}
            </div>
            {dir === 'ko' && t.eng && <div className="muted en small mt-8">{t.eng}</div>}
            {t.cat === 'b' && <div className="muted en small mt-8">{t.an}</div>}
            {t.cat === 'pl' && dir === 'en' && <div className="muted small mt-8">{t.ko}</div>}
            <Parts parts={t.parts} />
            {t.note && <div className="term-note">{t.note}</div>}
          </div>
        ) : (
          <div className="tap-hint">탭해서 정답 보기</div>
        )}
      </div>
      {open ? (
        <div className="grade-row">
          <button className="btn btn-bad-soft" onClick={() => grade(0)}>몰라요<small>다시 보기</small></button>
          <button className="btn btn-gray" onClick={() => grade(1)}>헷갈려요<small>내일 복습</small></button>
          <button className="btn btn-primary" onClick={() => grade(2)}>알아요<small>간격 늘리기</small></button>
        </div>
      ) : (
        <button className="btn btn-primary btn-block mt-16" onClick={flip}>
          정답 보기 <kbd>Space</kbd>
        </button>
      )}
    </div>
  );
}

/* ───────── 객관식 ───────── */
function MCQuestion({ q, answered, onAnswer }) {
  const [sel, setSel] = useState(null);
  useEffect(() => {
    setSel(null);
    if (q.promptLang === 'en' && q.kind !== 'plural') autoSay(q.t.en);
  }, [q]);
  const choose = (idx) => {
    if (answered) return;
    setSel(idx);
    onAnswer(q.choices[idx].ok, q.choices[idx].text);
  };
  useKey(
    (e) => {
      const n = Number(e.key);
      if (!answered && n >= 1 && n <= q.choices.length) choose(n - 1);
    },
    [answered, q]
  );
  const promptEl = q.highlight ? highlight(q.prompt, q.highlight) : q.prompt;
  return (
    <>
      <div className="q-card">
        <div className="q-meta">
          <CatBadge cat={q.t.cat} />
          {q.t.star && <StarBadge />}
        </div>
        {q.promptLang === 'en' && <SpeakBtn text={q.prompt} size="md" className="speak-float" />}
        <div className={'q-prompt ' + (q.promptLang === 'en' ? 'en' : 'ko')}>{promptEl}</div>
        <div className="q-ask mt-8">{q.ask}</div>
      </div>
      <div className="choices">
        {q.choices.map((c, idx) => {
          let cls = 'choice';
          if (answered) {
            if (c.ok) cls += ' is-correct';
            else if (idx === sel) cls += ' is-wrong';
            else cls += ' dim';
          }
          return (
            <button key={idx} className={cls} onClick={() => choose(idx)} disabled={!!answered}>
              <span className="num">{idx + 1}</span>
              <span className={q.choiceLang === 'en' || q.kind === 'plural' ? 'en' : ''}>{c.text}</span>
            </button>
          );
        })}
      </div>
      {answered && <Feedback ok={answered.ok} t={q.t} />}
    </>
  );
}

function highlight(text, part) {
  const idx = text.toLowerCase().indexOf(part.toLowerCase());
  if (idx < 0) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark>{text.slice(idx, idx + part.length)}</mark>
      {text.slice(idx + part.length)}
    </>
  );
}

/* ───────── 철자 쓰기 ───────── */
function SpellQuestion({ q, answered, onAnswer, practice, setCanNext }) {
  const [val, setVal] = useState('');
  const [hint, setHint] = useState(0);
  const [showParts, setShowParts] = useState(false);
  const [retyped, setRetyped] = useState(false);
  const [firstTry, setFirstTry] = useState('');
  const [recog, setRecog] = useState(''); // '' | 'busy' | 'err'
  const ref = useRef(null);
  const pad = useRef(null);
  const req = useRef({ id: 0, ctl: null });
  const hand = useStore().settings.spellInput === 'hand';

  const cancelRecog = () => {
    req.current.id++;
    req.current.ctl?.abort();
    setRecog('');
  };

  useEffect(() => {
    setVal('');
    setHint(0);
    setShowParts(false);
    setRetyped(false);
    setFirstTry('');
    cancelRecog();
    pad.current?.clear();
    if (!hand) setTimeout(() => ref.current?.focus(), 50);
  }, [q, hand]);

  const target = q.target;
  const letters = target.replace(/[^A-Za-z0-9]/g, '').length;
  const mask = (() => {
    let shown = 0;
    return target
      .split('')
      .map((ch) => {
        if (!/[A-Za-z0-9]/.test(ch)) return ch === ' ' ? '\u2002' : ch;
        shown++;
        return shown <= hint ? ch : '_';
      })
      .join(' ');
  })();

  const submit = (v = val) => {
    if (!v.trim()) return;
    if (!answered) {
      const ok = isCorrectSpell(q, v);
      setFirstTry(v);
      onAnswer(ok, v, hint > 0 ? { hinted: true } : undefined);
      if (ok) {
        speak(target);
        setCanNext(true);
      } else if (practice) {
        setVal('');
        setCanNext(false);
        if (hand) pad.current?.clear();
        else setTimeout(() => ref.current?.focus(), 30);
      } else setCanNext(true);
      return;
    }
    // 틀린 뒤 따라 쓰기
    if (practice && !answered.ok && !retyped) {
      if (isCorrectSpell(q, v)) {
        setRetyped(true);
        setCanNext(true);
        speak(target);
      } else {
        ref.current?.classList.remove('bad');
        void ref.current?.offsetWidth;
        ref.current?.classList.add('bad');
      }
    }
  };

  // 손글씨: 쓰기를 멈추면 읽고, 정답이면 바로 채점해요. 틀린 철자는 '확인'을 눌러야 채점돼요.
  const onIdle = async (strokes, w, h) => {
    req.current.ctl?.abort();
    const id = ++req.current.id;
    const ctl = new AbortController();
    req.current.ctl = ctl;
    setRecog('busy');
    try {
      const cands = await recognize(strokes, w, h, ctl.signal);
      if (id !== req.current.id) return;
      const top = cands[0] || '';
      setRecog('');
      setVal(top);
      const retypeStep = answered && practice && !answered.ok && !retyped;
      if (top && (!answered || retypeStep) && isCorrectSpell(q, top)) submitRef.current(top);
    } catch (e) {
      if (id !== req.current.id || e.name === 'AbortError') return;
      setRecog('err');
    }
  };
  const submitRef = useRef(submit);
  submitRef.current = submit;

  const inputCls = 'spell-input en' + (answered ? (answered.ok || retyped ? ' good' : firstTry && !val ? ' bad' : '') : '');
  const locked = answered && (answered.ok || retyped || !practice);
  return (
    <>
      <div className="q-card">
        <div className="q-meta">
          <CatBadge cat={q.t.cat} />
          {q.t.star && <StarBadge />}
        </div>
        <div className={'q-prompt ' + (q.t.cat === 'pl' ? 'en' : 'ko')}>{q.prompt}</div>
        <div className="q-ask mt-8">{q.ask}</div>
        {q.t.eng && <div className="muted en small mt-8">영어: {q.t.eng}</div>}
        {!answered && hint > 0 && <div className="hint-mask" aria-label="힌트">{mask}</div>}
        {!answered && showParts && q.t.parts.length > 0 && (
          <div className="mt-12" style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="parts">
              {q.t.parts.map((p, i) => (
                <span key={i} className="part"><b>{p.m === '결합모음' ? 'o' : '?'}</b><span>{p.m === '결합모음' ? '연결' : p.m}</span></span>
              ))}
            </div>
          </div>
        )}
      </div>
      <form
        className="mt-16"
        onSubmit={(e) => {
          e.preventDefault();
          if (locked) return;
          submit();
        }}
      >
        <input
          ref={ref}
          className={inputCls}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder={
            hand
              ? recog === 'busy'
                ? '읽는 중…'
                : answered && !answered.ok && practice && !retyped
                  ? '아래에 정답을 따라 써 보세요'
                  : '아래에 쓰면 읽은 글자가 나와요'
              : answered && !answered.ok && practice && !retyped
                ? '정답을 따라 써 보세요'
                : '철자 입력'
          }
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          lang="en"
          readOnly={!!locked || hand}
          tabIndex={hand ? -1 : undefined}
          aria-label={hand ? '읽은 글자' : '정답 입력'}
        />
        {hand && !locked && (
          <HandPad
            ref={pad}
            onIdle={onIdle}
            onChange={(n) => {
              if (!n) {
                cancelRecog();
                setVal('');
              } else if (recog === 'err') setRecog('');
            }}
            state={recog === 'busy' ? 'is-busy' : ''}
          />
        )}
        {hand && recog === 'err' && !locked && (
          <div className="small mt-8" style={{ color: 'var(--bad)' }}>
            글씨를 읽지 못했어요. 인터넷 연결을 확인하거나 키보드로 입력해 주세요.
          </div>
        )}
        {!answered && (
          <div className="grid-2 mt-12">
            <button type="button" className="btn btn-gray btn-md" onClick={() => setHint((h) => Math.min(letters, h + 1))}>
              <Icon name="bulb" size={18} /> 글자 힌트
            </button>
            {q.t.parts.length > 0 ? (
              <button type="button" className="btn btn-gray btn-md" onClick={() => setShowParts(true)} disabled={showParts}>
                구성 힌트
              </button>
            ) : (
              <button type="button" className="btn btn-gray btn-md" onClick={() => speak(target)}>
                <Icon name="speaker" size={18} /> 발음 힌트
              </button>
            )}
          </div>
        )}
        {!answered && (
          <button type="submit" className="btn btn-primary btn-block mt-12" disabled={!val.trim() || recog === 'busy'}>
            {hand ? '이대로 채점' : <>확인 <kbd>Enter</kbd></>}
          </button>
        )}
        {answered && practice && !answered.ok && !retyped && (
          <button type="submit" className="btn btn-soft btn-block mt-12" disabled={!val.trim() || recog === 'busy'}>
            따라 쓰기 확인
          </button>
        )}
        {!locked && (
          <button type="button" className="link-btn mt-12" onClick={() => setSetting('spellInput', hand ? 'type' : 'hand')}>
            {hand ? '키보드로 입력하기' : '손글씨로 쓰기'}
          </button>
        )}
      </form>
      {answered && (
        <Feedback ok={answered.ok} t={q.t}>
          {q.alt?.length > 0 && (
            <div className="detail small">
              같은 뜻: <b className="en">{q.alt.join(', ')}</b> 도 정답이에요
            </div>
          )}
          {!answered.ok && (
            <div className="detail">
              <div className="diff">
                <span className="diff-label">내 답</span>
                {diff(firstTry, target).user.map((c, i) => (
                  <span key={i} className={c.ok ? '' : 'x'}>{c.ch}</span>
                ))}
              </div>
              <div className="diff mt-8">
                <span className="diff-label">정답</span>
                {diff(firstTry, target).correct.map((c, i) => (
                  <span key={i} className={c.ok ? '' : 'm'}>{c.ch}</span>
                ))}
              </div>
              {practice && !retyped && <div className="mt-8 small">한 번 따라 쓰면 다음으로 넘어갈 수 있어요.</div>}
            </div>
          )}
        </Feedback>
      )}
    </>
  );
}

/* ───────── 용어 조립 ───────── */
function BuildQuestion({ q, answered, onAnswer, practice }) {
  const [placed, setPlaced] = useState([]);
  const [hint, setHint] = useState(false);
  useEffect(() => {
    setPlaced([]);
    setHint(false);
  }, [q]);
  const n = q.answer.length;
  const put = (chip) => {
    if (answered || placed.find((c) => c.key === chip.key)) return;
    const next = [...placed, chip];
    setPlaced(next);
    if (next.length === n) {
      const ok = next.every((c, i) => c.p.toLowerCase() === q.answer[i].p.toLowerCase());
      onAnswer(ok, next.map((c) => c.p).join(''));
      if (ok) speak(q.t.en);
    }
  };
  const undo = () => !answered && setPlaced((p) => p.slice(0, -1));
  useKey(
    (e) => {
      if (e.key === 'Backspace') undo();
    },
    [answered, placed]
  );
  return (
    <>
      <div className="q-card">
        <div className="q-meta">
          <CatBadge cat={q.t.cat} />
          {q.t.star && <StarBadge />}
        </div>
        <div className="q-prompt ko">{q.t.ko}</div>
        <div className="q-ask mt-8">구성요소를 순서대로 골라 용어를 완성하세요</div>
        {hint && !answered && (
          <div className="mt-12 small muted">
            {q.answer.map((c) => c.m).join(' + ')}
          </div>
        )}
        <div className="slots" aria-label="조립한 용어">
          {Array.from({ length: n }).map((_, i) => {
            const c = placed[i];
            if (!c) return <span key={i} className="slot" />;
            const st = answered ? (c.p.toLowerCase() === q.answer[i].p.toLowerCase() ? ' good' : ' bad') : '';
            return (
              <button key={i} className={'bchip placed en' + st} onClick={() => !answered && setPlaced(placed.slice(0, i))}>
                {c.p}
              </button>
            );
          })}
        </div>
      </div>
      {!answered && (
        <>
          <div className="build-chips">
            {q.chips.map((c) => (
              <button key={c.key} className={'bchip en' + (placed.find((x) => x.key === c.key) ? ' used' : '')} onClick={() => put(c)}>
                {c.p}
              </button>
            ))}
          </div>
          <div className="grid-2 mt-16">
            <button className="btn btn-gray btn-md" onClick={undo} disabled={!placed.length}>
              <Icon name="back" size={18} /> 하나 빼기
            </button>
            <button className="btn btn-gray btn-md" onClick={() => setHint(true)} disabled={hint || !practice}>
              <Icon name="bulb" size={18} /> 뜻 힌트
            </button>
          </div>
        </>
      )}
      {answered && (
        <Feedback ok={answered.ok} t={q.t}>
          {!answered.ok && (
            <div className="detail">
              정답 순서: <b className="en">{q.answer.map((c) => c.p).join(' + ')}</b>
            </div>
          )}
        </Feedback>
      )}
    </>
  );
}

/* ───────── 문제 진행기 ───────── */
function regenerate(q) {
  if (q.type === 'spell') return makeSpell(q.t);
  if (q.type === 'build') return makeBuild(q.t);
  return makeMC(q.t, q.kind === 'plural' ? 'plural' : q.kind);
}

export function Runner({ questions, mode = 'practice', wrongMode = false, onFinish, onExit, resultExtra, passScore = 80 }) {
  const [qs, setQs] = useState(questions);
  const [i, setI] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [canNext, setCanNext] = useState(true);
  const [results, setResults] = useState([]);
  const [round, setRound] = useState(0);
  const practice = mode === 'practice';
  const q = qs[i];
  const done = i >= qs.length;

  const onAnswer = (ok, input) => {
    if (answered) return;
    setAnswered({ ok, input });
    recordAnswer(q.t.id, ok, { wrongMode });
    if (q.type === 'mc') {
      setCanNext(true);
      if (ok && q.kind !== 'plural') autoSay(q.t.en);
    }
    if (q.type === 'build') setCanNext(true);
  };
  const next = () => {
    if (!answered || !canNext) return;
    setResults((r) => [...r, { q, ok: answered.ok }]);
    setAnswered(null);
    setCanNext(true);
    setI((x) => x + 1);
  };
  useKey(
    (e) => {
      if (e.key === 'Enter' && answered && canNext && !(e.target instanceof HTMLInputElement && q?.type === 'spell' && !answered)) {
        e.preventDefault();
        next();
      }
    },
    [answered, canNext, i]
  );

  const score = useMemo(() => pct(results.filter((r) => r.ok).length, results.length), [results]);
  useEffect(() => {
    if (done && results.length) onFinish?.(score, results);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, round]);

  const restart = (list) => {
    setQs(list.map(regenerate));
    setI(0);
    setResults([]);
    setAnswered(null);
    setRound((r) => r + 1);
  };

  if (done) {
    const wrongs = results.filter((r) => !r.ok);
    const passed = score >= passScore;
    return (
      <div className="stack">
        <div className="q-card">
          <Ring value={score} label={`${score}`} sub="점" />
          <h2 className="h2 mt-16">{passed ? '잘했어요! 통과예요 🎉' : score >= 50 ? '조금만 더 해볼까요?' : '다시 한 번 도전해요'}</h2>
          <p className="sub">
            {results.length}문제 중 {results.length - wrongs.length}문제를 맞혔어요
            {!passed && ` · ${passScore}점 이상이면 통과`}
          </p>
        </div>
        {wrongs.length > 0 && (
          <>
            <div className="section-title" style={{ marginTop: 12 }}>
              <h2>틀린 문제</h2>
              <span>오답노트에 저장됨</span>
            </div>
            <div className="list">
              {wrongs.map(({ q: wq }, k) => (
                <div key={k} className="term">
                  <div className="term-head">
                    <span className="term-en en">{wq.t.en}{wq.t.eng && <span className="term-eng"> ({wq.t.eng})</span>}</span>
                    <SpeakBtn text={wq.t.en} />
                    <span className="spacer" />
                    <CatBadge cat={wq.t.cat} />
                  </div>
                  <div className="term-ko">{wq.t.cat === 'pl' ? `${wq.t.ko} → ${wq.t.an}` : wq.t.ko}</div>
                </div>
              ))}
            </div>
          </>
        )}
        <div className="stack mt-8">
          {wrongs.length > 0 && (
            <button className="btn btn-primary btn-block" onClick={() => restart(shuffle(wrongs.map((r) => r.q)))}>
              틀린 {wrongs.length}문제 다시 풀기
            </button>
          )}
          {resultExtra}
          <button className="btn btn-gray btn-block" onClick={() => restart(shuffle(qs))}>
            처음부터 다시
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <SessHead i={i} n={qs.length} onExit={onExit} />
      {q.type === 'mc' && <MCQuestion q={q} answered={answered} onAnswer={onAnswer} />}
      {q.type === 'spell' && <SpellQuestion q={q} answered={answered} onAnswer={onAnswer} practice={practice} setCanNext={setCanNext} />}
      {q.type === 'build' && <BuildQuestion q={q} answered={answered} onAnswer={onAnswer} practice={practice} />}
      {answered && (
        <div className="bottom-cta">
          <button className="btn btn-primary btn-block" onClick={next} disabled={!canNext}>
            {i + 1 >= qs.length ? '결과 보기' : '다음'} <kbd>Enter</kbd>
          </button>
          {!canNext && practice && (
            <button className="btn btn-gray btn-block btn-md mt-8" onClick={() => setCanNext(true)}>
              따라 쓰기 건너뛰기
            </button>
          )}
        </div>
      )}
    </div>
  );
}
