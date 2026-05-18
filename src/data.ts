/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    type: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
  }[];
}

export const questions: Question[] = [
  // E vs I
  {
    id: 1,
    text: "기다리고 기다리던 주말! 당신이 원하는 데이트는?",
    options: [
      { text: "사람들이 북적이는 핫플레이스에서 활기차게!", type: 'E' },
      { text: "조용한 카페나 집에서 우리끼리 오붓하게", type: 'I' }
    ]
  },
  {
    id: 2,
    text: "데이트 중 우연히 친구를 만났을 때 당신은?",
    options: [
      { text: "반갑게 인사하고 연인을 친구에게 소개한다", type: 'E' },
      { text: "가볍게 인사만 하고 얼른 둘만의 시간을 보낸다", type: 'I' }
    ]
  },
  {
    id: 3,
    text: "모임에 연인과 함께 갔을 때 당신의 모습은?",
    options: [
      { text: "새로운 사람들과도 금방 친해지며 대화를 주도한다", type: 'E' },
      { text: "주로 연인 곁에 머물며 아는 사람들과만 대화한다", type: 'I' }
    ]
  },
  // S vs N
  {
    id: 4,
    text: "연인과 밤하늘의 별을 볼 때 드는 생각은?",
    options: [
      { text: "\"와 진짜 많다! 저기 북두칠성인가?\"", type: 'S' },
      { text: "\"저 별에는 외계인이 살고 있을까? 우리도 저기로 갈 수 있을까?\"", type: 'N' }
    ]
  },
  {
    id: 5,
    text: "기념일 선물로 더 선호하는 스타일은?",
    options: [
      { text: "내가 평소 필요하다고 했던 실용적인 물건", type: 'S' },
      { text: "우리의 추억이 담긴 편지나 센스 있는 서프라이즈 선물", type: 'N' }
    ]
  },
  {
    id: 6,
    text: "좋아하는 드라마나 영화를 볼 때 당신은?",
    options: [
      { text: "스토리의 구성이나 전개 상황에 집중한다", type: 'S' },
      { text: "등장인물의 감정에 이입하거나 나중에 생길 일을 상상한다", type: 'N' }
    ]
  },
  // T vs F
  {
    id: 7,
    text: "연인이 \"나 오늘 속상한 일 있었어...\"라고 한다면?",
    options: [
      { text: "\"왜? 무슨 일인데? 누가 그랬어?\"", type: 'T' },
      { text: "\"어머... 진짜 속상했겠다. 많이 힘들었지?\"", type: 'F' }
    ]
  },
  {
    id: 8,
    text: "연인이 약속 시간에 30분 늦었을 때 드는 생각은?",
    options: [
      { text: "늦은 이유가 타당한지(교통 체증 등)부터 확인한다", type: 'T' },
      { text: "나를 기다리게 해서 서운한 마음이 먼저 든다", type: 'F' }
    ]
  },
  {
    id: 9,
    text: "연인과 갈등이 생겼을 때 당신의 해결 방식은?",
    options: [
      { text: "조목조목 따져가며 시시비비를 가리고 결론을 낸다", type: 'T' },
      { text: "서로 상처받지 않게 대화하며 관계 회복에 집중한다", type: 'F' }
    ]
  },
  // J vs P
  {
    id: 10,
    text: "여행 가기 전, 당신의 계획 스타일은?",
    options: [
      { text: "시간 단위로 일정과 맛집 동선을 짜야 마음이 편하다", type: 'J' },
      { text: "대략적인 지역만 정하고 그때그때 끌리는 곳으로 간다", type: 'P' }
    ]
  },
  {
    id: 11,
    text: "데이트 중 갑자기 비가 온다면?",
    options: [
      { text: "미리 생각해둔 실내 장소로 즉시 이동한다", type: 'J' },
      { text: "\"비 오는 것도 나름 느낌 있네~\" 근처 카페로 들어간다", type: 'P' }
    ]
  },
  {
    id: 12,
    text: "내일 있을 데이트를 위해 오늘 밤 당신은?",
    options: [
      { text: "입고 나갈 옷과 가방을 미리 챙겨둔다", type: 'J' },
      { text: "내일 아침 일어나는 시간에 맞춰 준비한다", type: 'P' }
    ]
  }
];

export interface MBTIResult {
  type: string;
  title: string;
  description: string;
  traits: string[];
  bestMatch: string;
  worstMatch: string;
  color: string;
}

export const mbtiResults: Record<string, MBTIResult> = {
  'ENFP': {
    type: 'ENFP',
    title: '자유로운 영혼의 연애가',
    description: '아이디어가 넘치고 열정적이에요. 연애에서도 늘 새로운 즐거움을 찾으며 연인을 즐겁게 해주는 재능이 있습니다.',
    traits: ['리액션 부자', '금방 사랑에 빠짐', '창의적인 데이트'],
    bestMatch: 'INTJ',
    worstMatch: 'ISTJ',
    color: 'bg-yellow-100'
  },
  'INFJ': {
    type: 'INFJ',
    title: '사색하는 낭만주의자',
    description: '겉으론 조용해 보이지만 내면은 깊은 로맨틱함을 품고 있어요. 진실된 감정 교류를 가장 중요하게 생각합니다.',
    traits: ['깊은 배려심', '정신적 교감 중시', '신중한 시작'],
    bestMatch: 'ENFP',
    worstMatch: 'ESTP',
    color: 'bg-indigo-100'
  },
  'ESTP': {
    type: 'ESTP',
    title: '스릴을 즐기는 연애 고수',
    description: '적극적이고 에너지가 넘쳐요. 연인을 리드하며 즐거운 에너지를 전파하는 스타일입니다.',
    traits: ['화끈한 성격', '직진 연애', '현재에 집중함'],
    bestMatch: 'ISFJ',
    worstMatch: 'INFJ',
    color: 'bg-orange-100'
  },
  'ISFJ': {
    type: 'ISFJ',
    title: '따뜻한 헌신가',
    description: '연인의 일거수일투족을 세심하게 챙겨주는 스타일이에요. 안정감 있고 편안한 연애를 선호합니다.',
    traits: ['섬세한 챙김', '책임감 강함', '한결같은 사랑'],
    bestMatch: 'ESTP',
    worstMatch: 'ENTP',
    color: 'bg-green-100'
  },
  'ENTP': {
    type: 'ENTP',
    title: '유쾌한 대화가',
    description: '호기심이 많고 대화하는 것을 즐겨요. 연애에서도 서로를 성장시킬 수 있는 지적인 대화를 중요시합니다.',
    traits: ['기발한 데이트', '솔직한 감정 표현', '토론을 즐김'],
    bestMatch: 'INFJ',
    worstMatch: 'ISFJ',
    color: 'bg-sky-100'
  },
  'INTJ': {
    type: 'INTJ',
    title: '전략적인 사랑꾼',
    description: '감정 표현은 서툴지 몰라도 배려와 미래를 철저히 계획하는 사람이에요. 신뢰를 기반으로 한 안정적인 관계를 추구합니다.',
    traits: ['단호한 결정', '독립적인 성향', '성장의 동반자'],
    bestMatch: 'ENFP',
    worstMatch: 'ESFP',
    color: 'bg-purple-100'
  },
  'ESFP': {
    type: 'ESFP',
    title: '인간 비타민 연애가',
    description: '사교적이고 낙천적이에요. 연인과 함께 있을 때 세상에서 가장 행복한 에너지를 뿜어냅니다.',
    traits: ['깜짝 서프라이즈', '풍부한 애정 표현', '지루함 금지'],
    bestMatch: 'ISFJ',
    worstMatch: 'INTJ',
    color: 'bg-pink-100'
  },
  'ISTJ': {
    type: 'ISTJ',
    title: '성실한 수호자',
    description: '가장 믿음직스러운 연인이에요. 감정의 기복이 적고 실용적인 선물이나 행동으로 사랑을 증명합니다.',
    traits: ['약속 칼준수', '성실함의 대명사', '체계적인 계획'],
    bestMatch: 'ESFP',
    worstMatch: 'ENFP',
    color: 'bg-blue-100'
  },
  'ENTJ': {
    type: 'ENTJ',
    title: '카리스마 리더 연애가',
    description: '연애에서도 주도적인 역할을 선호해요. 연인과 함께 목표를 이루어나가는 것에 큰 목표를 둡니다.',
    traits: ['강력한 추진력', '미래 지향적', '화끈한 문제 해결'],
    bestMatch: 'INFP',
    worstMatch: 'ISFP',
    color: 'bg-red-100'
  },
  'INFP': {
    type: 'INFP',
    title: '꿈꾸는 감성주의자',
    description: '이상적인 사랑을 꿈꿔요. 연인의 감정을 깊이 이해하고 자신의 마음을 아름답게 표현할 줄 압니다.',
    traits: ['풍부한 상상력', '타인 공감 능력', '소중한 가치 존중'],
    bestMatch: 'ENTJ',
    worstMatch: 'ESTJ',
    color: 'bg-violet-100'
  },
  'ESTJ': {
    type: 'ESTJ',
    title: '현실적인 관리자',
    description: '명확한 기준을 가지고 연애를 이끌어나가요. 솔직하고 시원시원한 성격이 매력적입니다.',
    traits: ['효율적 관계', '직설적인 피드백', '가정적인 모습'],
    bestMatch: 'ISFP',
    worstMatch: 'INFP',
    color: 'bg-emerald-100'
  },
  'ISFP': {
    type: 'ISFP',
    title: '다정다감한 예술가',
    description: '온화하고 친절해요. 현재의 순간을 즐기며 연인의 취향을 존중해주는 따뜻한 마음을 가졌습니다.',
    traits: ['자유로운 영혼', '섬세한 감수성', '충돌 회피'],
    bestMatch: 'ESTJ',
    worstMatch: 'ENTJ',
    color: 'bg-amber-100'
  },
  'ENFJ': {
    type: 'ENFJ',
    title: '정의로운 지도자',
    description: '연인에게 헌신적이고 공감을 잘해줘요. 타인의 성장을 돕는 것을 좋아하며 따뜻한 조언을 아끼지 않습니다.',
    traits: ['이타적인 사랑', '높은 사회성', '긍정적인 영향력'],
    bestMatch: 'INTP',
    worstMatch: 'ISTP',
    color: 'bg-rose-100'
  },
  'INTP': {
    type: 'INTP',
    title: '논리적인 탐구가',
    description: '호기심이 많고 혼자만의 세계가 확실해요. 연애 초기에는 다소 어색할 수 있지만 깊은 지적 공감을 추구합니다.',
    traits: ['창의적 비판', '자유를 즐김', '독창적 아이디어'],
    bestMatch: 'ENFJ',
    worstMatch: 'ESFJ',
    color: 'bg-teal-100'
  },
  'ESFJ': {
    type: 'ESFJ',
    title: '다정한 봉사자',
    description: '주변 사람들을 챙기는 것을 좋아하고 연인의 기분을 민감하게 파악해요. 사교적이고 따뜻한 연애를 지향합니다.',
    traits: ['뛰어난 친근감', '예의 바른 행동', '소속감 중요'],
    bestMatch: 'ISFP',
    worstMatch: 'INTP',
    color: 'bg-fuchsia-100'
  },
  'ISTP': {
    type: 'ISTP',
    title: '무심한 듯 따뜻한 츤데레',
    description: '말보다는 행동으로 보여주는 스타일이에요. 실용적인 맥락을 중시하며 간섭받는 것을 싫어합니다.',
    traits: ['과묵한 매력', '적응력 만렙', '솔직 담백함'],
    bestMatch: 'ESFJ',
    worstMatch: 'ENFJ',
    color: 'bg-slate-200'
  }
};
