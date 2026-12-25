/**
 * 손글씨 인식: 획 좌표만 Google 필기 인식(Input Tools)으로 보내 후보 단어를 받아요.
 * strokes: [[xs[], ys[], ts[]], ...]
 * 맞춤법 교정 없이 쓴 그대로 읽어 첫 번째 후보를 채점에 써요.
 */
const URL = 'https://inputtools.google.com/request?ime=handwriting&app=mobilesearch&cs=1&oe=UTF-8';

export async function recognize(strokes, width, height, signal) {
  const res = await fetch(URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify({
      options: 'enable_pre_space',
      requests: [
        {
          writing_guide: { writing_area_width: Math.round(width), writing_area_height: Math.round(height) },
          ink: strokes,
          language: 'en',
        },
      ],
    }),
  });
  if (!res.ok) throw new Error('http ' + res.status);
  const j = await res.json();
  if (j[0] !== 'SUCCESS') throw new Error('fail');
  return (j[1]?.[0]?.[1] || []).map((s) => s.trim()).filter(Boolean);
}
