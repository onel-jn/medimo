export const STEPS = [
  { k: 'learn', n: '개념 학습', d: '뜻과 구성요소를 읽고 이해해요', icon: 'book' },
  { k: 'flash', n: '카드 암기', d: '앞뒤를 넘기며 외워요', icon: 'cards' },
  { k: 'quiz', n: '객관식', d: '뜻과 용어를 골라요', icon: 'list' },
  { k: 'spell', n: '철자 쓰기', d: '영어 스펠링을 직접 써요', icon: 'pen' },
  { k: 'build', n: '용어 조립', d: '어근·접두사·접미사를 조합해요', icon: 'puzzle' },
  { k: 'test', n: '단원 평가', d: '20문항 종합, 80점이면 통과', icon: 'trophy' },
];

export const stepDone = (v) => v === true || (typeof v === 'number' && v >= 80);
