import { Question, ResultProfile, ResultTypeKey } from './types';

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    text: "현재 나이대는 어떻게 되나요?",
    options: [
      { id: "q1o1", text: "20대", effect: { ageGroup: "20s" } },
      { id: "q1o2", text: "30대", effect: { ageGroup: "30s" } },
      { id: "q1o3", text: "40대", effect: { ageGroup: "40s" } },
      { id: "q1o4", text: "50대 이상", effect: { ageGroup: "50plus" } }
    ]
  },
  {
    id: "q2",
    text: "현재의 저축/투자 습관을 가장 잘 표현하는 것은?",
    options: [
      { id: "q2o1", text: "여유 있을 때만 가끔 한다.", effect: { financeScore: 1, growthScore: 1 } },
      { id: "q2o2", text: "월급에서 일정 비율을 자동이체로 모은다.", effect: { financeScore: 3, stabilityScore: 1 } },
      { id: "q2o3", text: "저축보다는 투자(주식/펀드/기타)에 더 많이 넣는다.", effect: { financeScore: 2, growthScore: 3 } },
      { id: "q2o4", text: "크게 준비 안 하고 그냥 흘러가는 대로 쓴다.", effect: { } }
    ]
  },
  {
    id: "q3",
    text: "예상치 못한 지출(병원비·수리비 등) 200만 원이 생기면?",
    options: [
      { id: "q3o1", text: "카드 할부부터 떠올린다.", effect: { } },
      { id: "q3o2", text: "비상자금을 쓸 것 같다.", effect: { financeScore: 2, stabilityScore: 2 } },
      { id: "q3o3", text: "보험/보장 여부부터 확인할 것 같다.", effect: { stabilityScore: 3, healthScore: 1 } },
      { id: "q3o4", text: "가족이나 지인에게 빌릴 수도 있다.", effect: { } }
    ]
  },
  {
    id: "q4",
    text: "본인의 건강관리 습관은 어느 쪽에 가까운가요?",
    options: [
      { id: "q4o1", text: "운동 거의 안 하고, 식습관도 자유롭게 먹는 편이다.", effect: { } },
      { id: "q4o2", text: "주 1~2회 정도 가벼운 운동을 한다.", effect: { healthScore: 2 } },
      { id: "q4o3", text: "주 3회 이상 규칙적으로 운동하고 식단도 어느 정도 신경 쓴다.", effect: { healthScore: 4 } },
      { id: "q4o4", text: "건강검진 결과를 보고 나서 좀 더 신경 쓰려고 노력 중이다.", effect: { healthScore: 2, stabilityScore: 1 } }
    ]
  },
  {
    id: "q5",
    text: "건강검진/병원 기록 관리는 어떻게 하고 있나요?",
    options: [
      { id: "q5o1", text: "아플 때만 병원 가고, 기록은 따로 관리 안 한다.", effect: { } },
      { id: "q5o2", text: "정기적으로 건강검진을 받으려고 한다.", effect: { healthScore: 2, stabilityScore: 1 } },
      { id: "q5o3", text: "검진 결과도 사진으로 보관하거나 어디에 저장해둔다.", effect: { healthScore: 2, stabilityScore: 2 } },
      { id: "q5o4", text: "정기검진+병원비/보험청구도 꾸준히 챙긴다.", effect: { healthScore: 3, stabilityScore: 3 } }
    ]
  },
  {
    id: "q6",
    text: "연금(국민연금·퇴직연금·개인연금 등)에 대한 생각은?",
    options: [
      { id: "q6o1", text: "국민연금 정도면 어떻게든 되지 않을까?", effect: { financeScore: 1 } },
      { id: "q6o2", text: "퇴직연금·개인연금도 어느 정도 준비하고 있다.", effect: { financeScore: 3, stabilityScore: 2 } },
      { id: "q6o3", text: "아직은 거의 준비 못했지만, 신경 쓰고 있다.", effect: { financeScore: 1, growthScore: 1 } },
      { id: "q6o4", text: "복잡해서 잘 모르겠고, 나중에 알아볼 생각이다.", effect: { } }
    ]
  },
  {
    id: "q7",
    text: "앞으로 10년 동안의 ‘일’(커리어)에 대한 계획은?",
    options: [
      { id: "q7o1", text: "지금 회사/업을 계속 유지할 것 같다.", effect: { stabilityScore: 2 } },
      { id: "q7o2", text: "이직·승진·연봉 상승 등 커리어 업을 준비 중이다.", effect: { growthScore: 3, financeScore: 1 } },
      { id: "q7o3", text: "자영업/창업 등 새로운 도전을 생각 중이다.", effect: { growthScore: 4, financeScore: 1 } },
      { id: "q7o4", text: "정확한 계획은 없고, 상황을 봐가며 결정할 것 같다.", effect: { growthScore: 1 } }
    ]
  },
  {
    id: "q8",
    text: "평소 소비 패턴을 가장 잘 말해주는 문장을 골라주세요.",
    options: [
      { id: "q8o1", text: "지금의 행복이 중요하니, 경험·취미에 아낌없이 쓴다.", effect: { growthScore: 2 } },
      { id: "q8o2", text: "큰 지출은 신중하게, 소소한 지출은 적당히 즐긴다.", effect: { financeScore: 2, stabilityScore: 1 } },
      { id: "q8o3", text: "필요한 것 위주로 쓰고 최대한 남긴다.", effect: { financeScore: 3 } },
      { id: "q8o4", text: "얼마 쓰는지 정확히는 잘 모른다.", effect: { } }
    ]
  },
  {
    id: "q9",
    text: "금전·건강에 대한 불안감 수준은 어떤가요?",
    options: [
      { id: "q9o1", text: "크게 불안하진 않다.", effect: { stabilityScore: 1 } },
      { id: "q9o2", text: "가끔 걱정되지만, 어떻게든 되겠지 싶다.", effect: { stabilityScore: 1, growthScore: 1 } },
      { id: "q9o3", text: "생각하면 불안해지고, 막연한 걱정이 있다.", effect: { growthScore: 1 } },
      { id: "q9o4", text: "불안해서 뭐라도 해야겠다는 생각이 들고, 정보 찾는 편이다.", effect: { growthScore: 2, stabilityScore: 1 } }
    ]
  }
];

export const RESULT_PROFILES: Record<ResultTypeKey, ResultProfile> = {
  stable: {
    key: 'stable',
    title: "재정 단단, 건강 안정형",
    subtitle: "꾸준함이 만든 든든한 미래",
    summary: "지금처럼만 유지하면, 10년 후에도 큰 흔들림 없이 평온한 일상을 누릴 가능성이 높습니다.",
    description: "현재의 저축·연금·건강관리 습관을 유지한다면, 10년 후 당신은 동년배 중에서 가장 여유로운 삶을 살고 있을 것입니다. 큰 대박보다는 확실한 안정을 추구하는 당신의 선택이 빛을 발하는 시기입니다."
  },
  badFinance_goodHealth: {
    key: 'badFinance_goodHealth',
    title: "재정 불안, 건강 양호형",
    subtitle: "몸은 튼튼하지만 지갑은 걱정",
    summary: "건강 관리는 훌륭하지만, 재정적인 완충장치가 부족해 예상치 못한 지출에 취약할 수 있습니다.",
    description: "10년 후의 당신은 체력적으로는 누구보다 자신 있지만, 돈 문제로 인해 하고 싶은 것을 참아야 할 수도 있습니다. 건강한 신체를 바탕으로 지금부터라도 소액 저축과 노후 준비를 시작한다면 완벽해질 수 있습니다."
  },
  goodFinance_badHealth: {
    key: 'goodFinance_badHealth',
    title: "건강 경고, 재정 양호형",
    subtitle: "성공했지만 돌봐야 할 몸",
    summary: "자산과 소득은 넉넉해지지만, 건강 문제가 당신의 발목을 잡을 수 있습니다.",
    description: "열심히 달려온 덕분에 경제적인 여유는 생겼지만, 병원비로 그 돈이 나갈 수 있습니다. 10년 후 진정한 부자가 되기 위해서는 지금 당장 운동화 끈을 매고, 식단을 점검해야 합니다."
  },
  challenge: {
    key: 'challenge',
    title: "성장 지향 도전형",
    subtitle: "다이내믹한 인생의 주인공",
    summary: "도전과 성장을 추구하는 10년이 될 것입니다. 다만 변동폭과 스트레스 관리도 필요합니다.",
    description: "10년 후 당신은 아마도 새로운 사업을 하고 있거나, 전문가로서 이름을 날리고 있을 것입니다. 다만 높은 성장 뒤에는 리스크도 따릅니다. 안전망(보험, 비상금)을 조금 더 챙겨둔다면 더 과감하게 도전할 수 있습니다."
  },
  restart: {
    key: 'restart',
    title: "전반적 개선 필요, 리스타트형",
    subtitle: "지금이 바로 골든타임",
    summary: "지금은 여러모로 ‘다시 시작’이 필요한 시점입니다. 작은 습관 하나가 10년을 바꿉니다.",
    description: "걱정하지 마세요. 미래는 정해지지 않았습니다. 재정, 건강, 습관 중 오늘 당장 실천할 수 있는 한 가지만 시작해보세요. 10년 후의 모습은 지금부터 당신이 쓰는 일기에 따라 완전히 달라질 수 있습니다."
  }
};
