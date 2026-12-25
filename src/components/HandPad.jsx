import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react';
import Icon from './Icon.jsx';

/** 손글씨 패드: 획이 끝나고 잠시 멈추면 onIdle(strokes, w, h)를 불러요. */
const HandPad = forwardRef(function HandPad({ onIdle, onChange, disabled, state = '', idleMs = 650 }, ref) {
  const canvas = useRef(null);
  const strokes = useRef([]);
  const cur = useRef(null);
  const t0 = useRef(0);
  const timer = useRef(0);

  const color = () => getComputedStyle(canvas.current).getPropertyValue('--text').trim() || '#191f28';

  const redraw = useCallback(() => {
    const c = canvas.current;
    if (!c) return;
    const dpr = window.devicePixelRatio || 1;
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = color();
    for (const [xs, ys] of strokes.current) {
      ctx.beginPath();
      ctx.moveTo(xs[0], ys[0]);
      if (xs.length === 1) ctx.lineTo(xs[0] + 0.1, ys[0] + 0.1);
      for (let i = 1; i < xs.length; i++) ctx.lineTo(xs[i], ys[i]);
      ctx.stroke();
    }
  }, []);

  const size = useCallback(() => {
    const c = canvas.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    c.width = Math.round(r.width * dpr);
    c.height = Math.round(r.height * dpr);
    redraw();
  }, [redraw]);

  useEffect(() => {
    size();
    const ro = new ResizeObserver(size);
    ro.observe(canvas.current);
    return () => {
      ro.disconnect();
      clearTimeout(timer.current);
    };
  }, [size]);

  const changed = () => {
    onChange?.(strokes.current.length);
    clearTimeout(timer.current);
    if (!strokes.current.length) return;
    const r = canvas.current.getBoundingClientRect();
    timer.current = setTimeout(() => onIdle?.(strokes.current.map((s) => s.map((a) => [...a])), r.width, r.height), idleMs);
  };

  const clear = () => {
    strokes.current = [];
    cur.current = null;
    clearTimeout(timer.current);
    redraw();
    onChange?.(0);
  };
  const undo = () => {
    strokes.current = strokes.current.slice(0, -1);
    redraw();
    changed();
  };
  useImperativeHandle(ref, () => ({ clear }));

  const pos = (e) => {
    const r = canvas.current.getBoundingClientRect();
    return [Math.round(e.clientX - r.left), Math.round(e.clientY - r.top)];
  };
  const down = (e) => {
    if (disabled || (e.pointerType === 'mouse' && e.button !== 0)) return;
    e.preventDefault();
    canvas.current.setPointerCapture(e.pointerId);
    clearTimeout(timer.current);
    if (!strokes.current.length) t0.current = performance.now();
    const [x, y] = pos(e);
    cur.current = [[x], [y], [Math.round(performance.now() - t0.current)]];
    strokes.current.push(cur.current);
    redraw();
  };
  const move = (e) => {
    if (!cur.current) return;
    e.preventDefault();
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of evs.length ? evs : [e]) {
      const [x, y] = pos(ev);
      const [xs, ys, ts] = cur.current;
      if (x === xs[xs.length - 1] && y === ys[ys.length - 1]) continue;
      xs.push(x);
      ys.push(y);
      ts.push(Math.round(performance.now() - t0.current));
    }
    redraw();
  };
  const up = () => {
    if (!cur.current) return;
    cur.current = null;
    changed();
  };

  return (
    <div className={'hand-pad ' + state + (disabled ? ' is-disabled' : '')}>
      <canvas
        ref={canvas}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        aria-label="손글씨 입력 칸"
      />
      <span className="hand-guide" aria-hidden="true" />
      <div className="hand-tools">
        <button type="button" className="btn btn-gray btn-sm" onClick={undo} disabled={disabled}>
          <Icon name="back" size={16} /> 한 획 지우기
        </button>
        <button type="button" className="btn btn-gray btn-sm" onClick={clear} disabled={disabled}>
          <Icon name="trash" size={16} /> 모두 지우기
        </button>
      </div>
    </div>
  );
});

export default HandPad;
