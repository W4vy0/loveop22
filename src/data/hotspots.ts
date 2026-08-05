import { Hotspot } from '../types';

export const HOTSPOTS: Hotspot[] = [
  {
    id: 'crack-univ',
    name: '크랙 대학 캠퍼스',
    region: '신촌 / 대학가',
    city: '서울 북서',
    themeColor: '#06b6d4', // Cyber Cyan
    themeBorder: 'border-cyan-500',
    themeBg: 'bg-cyan-950/40',
    loveGauge: 38,
    crisisLevel: '경계',
    description: '시험 기간 도서관과 캠퍼스 잔디밭에서 어색한 썸과 선후배 간 눈치싸움이 폭발하는 2026 대표 학업/연애 거점.',
    assignedTeamId: 'team1',
    assignedAgentIds: ['eric', 'noah', 'bella'],
    coords: { x: 26, y: 16 },
    incidentLog: '[실시간 감지] 중앙 도서관 3층 열람실에서 2학년 복학생과 신입생 간의 커피 건네기 머뭇거림 포착! 벨라 요원이 입사각 계산 중.',
    specialRules: '중앙도서관 구역에서는 정적 유지를 위해 핑크 샷 소음기 장착 필수.'
  },
  {
    id: 'namsan-tower',
    name: '남산 사랑의 열쇠 타워',
    region: '남산 / 서울중심',
    city: '서울',
    themeColor: '#10b981', // Emerald Green
    themeBorder: 'border-emerald-500',
    themeBg: 'bg-emerald-950/40',
    loveGauge: 78,
    crisisLevel: '보통',
    description: '수만 개의 자물쇠에 담긴 약속과 기원이 축적되어 천계의 러브 에너지 파동이 매우 강력하게 발생하는 거점.',
    assignedTeamId: 'team3',
    assignedAgentIds: ['leo', 'rose'],
    coords: { x: 38, y: 22 },
    incidentLog: '[실시간 감지] 열쇠 난간 앞에서 헤어진 옛 연인이 우연히 1년 만에 재회! 로즈 요원의 리트라이 샷 저격 준비.',
    specialRules: '자물쇠의 금속 반사로 인해 데스티니 탄환의 호응도가 15% 상승.'
  },
  {
    id: 'hongdae-club',
    name: '홍대 클럽 제로',
    region: '홍대 / 인천서해',
    city: '인천/서해',
    themeColor: '#ec4899', // Neon Pink
    themeBorder: 'border-pink-500',
    themeBg: 'bg-pink-950/40',
    loveGauge: 92,
    crisisLevel: '보통',
    description: '네온 조명과 강렬한 비트 속에서 솟구치는 호감과 자극적인 인연이 교차하는 젊음의 열기 거점.',
    assignedTeamId: 'team2',
    assignedAgentIds: ['luna', 'leo'],
    coords: { x: 14, y: 28 },
    incidentLog: '[실시간 감지] 바 테이블 근처에서 호감을 표현하지 못하고 칵테일만 만지작거리는 남녀 감지. 루나 요원 투입.',
    specialRules: '화려한 미러볼과 네온 조명으로 큐피드 변신 스파크가 자연스럽게 은폐됨.'
  },
  {
    id: 'hanriver-park',
    name: '여의도 한강 공원',
    region: '여의도 / 경기남부',
    city: '경기',
    themeColor: '#3b82f6', // Electric Blue
    themeBorder: 'border-blue-500',
    themeBg: 'bg-blue-950/40',
    loveGauge: 82,
    crisisLevel: '주의',
    description: '밤바람, 잔디밭 돗자리, 라면과 캔맥주, 버스킹 음악이 삼박자를 이루는 로맨틱 일상 연애 거점.',
    assignedTeamId: 'team1',
    assignedAgentIds: ['noah', 'lily'],
    coords: { x: 28, y: 34 },
    incidentLog: '[실시간 감지] 버스킹 가수의 멜로디에 맞춰 손끝이 살짝 닿은 썸남썸녀 포착! 노아 요원이 따스한 핑크 샷 발사.',
    specialRules: '강바람 유속을 감안한 궤적 수정 진행.'
  },
  {
    id: 'crack-pizza',
    name: '크랙 피자 가게',
    region: '연남 / 충북거점',
    city: '충북',
    themeColor: '#f97316', // Neon Orange
    themeBorder: 'border-orange-500',
    themeBg: 'bg-orange-950/40',
    loveGauge: 85,
    crisisLevel: '주의',
    description: '치즈가 길게 늘어나는 순간 눈이 마주치며 호감도가 급상승하는 핫플레이스 피자펍. 데이트 코스로 인기 폭발 중.',
    assignedTeamId: 'team2',
    assignedAgentIds: ['lily', 'luna', 'eric'],
    coords: { x: 44, y: 38 },
    incidentLog: '[실시간 감지] 2번 창가 테이블, 첫 데이트 커플이 피자 조각을 양보하며 스킨십 찬스 발생! 릴리 요원이 핑크 샷 발사 대기.',
    specialRules: '피자 향기와 탄산음료 기포로 인해 탄환 궤적이 약간 굴절될 수 있음.'
  },
  {
    id: 'gangnam-skylounge',
    name: '대전 스카이 루프탑',
    region: '대전 / 충남중부',
    city: '대전',
    themeColor: '#f59e0b', // Gold Amber
    themeBorder: 'border-amber-500',
    themeBg: 'bg-amber-950/40',
    loveGauge: 64,
    crisisLevel: '경계',
    description: '야경이 한눈에 내려다보이는 고급 루프탑 바. 고백 성공률이 가장 높지만 실패 시 후유증도 큰 하이리스크 지역.',
    assignedTeamId: 'team3',
    assignedAgentIds: ['kai', 'hugo', 'ivy'],
    coords: { x: 52, y: 48 },
    incidentLog: '[실시간 감지] 야경이 시원하게 보이는 테라스 석, 3년차 커플의 결혼 고백 작전 개시! 휴고 팀장이 디렉팅 중.',
    specialRules: '바람이 강하므로 카이 요원의 정밀 피스톨 사격 사격선 교정이 필요함.'
  },
  {
    id: 'haeundae-beach',
    name: '부산 해운대 라운지',
    region: '해운대구 / 영남',
    city: '부산',
    themeColor: '#8b5cf6', // Tropical Purple
    themeBorder: 'border-purple-500',
    themeBg: 'bg-purple-950/40',
    loveGauge: 52,
    crisisLevel: '심각',
    description: '파도 소리와 바닷바람 속 장거리 연애 커플들의 헤어짐 위기와 극적 재회가 빈번하게 교차하는 영남권 최고 거점.',
    assignedTeamId: 'team4',
    assignedAgentIds: ['mia', 'rose'],
    coords: { x: 80, y: 68 },
    incidentLog: '[실시간 감지] 서울-부산 장거리 커플이 기차역으로 가기 전 마지막 대화 중. 미아 요원이 큐피드 라이플 조준 완료.',
    specialRules: '해풍 영향으로 큐피드 라이플 사거리 1.2km 확장 조준 필요.'
  },
  {
    id: 'jeju-sunset',
    name: '제주 애월 노을 카페',
    region: '애월읍 / 제주',
    city: '제주',
    themeColor: '#f43f5e', // Sunset Rose
    themeBorder: 'border-rose-500',
    themeBg: 'bg-rose-950/40',
    loveGauge: 88,
    crisisLevel: '보통',
    description: '붉게 물드는 석양 아래에서 운명적인 사랑이 싹트는 대한민국 최남단 힐링 & 운명 거점.',
    assignedTeamId: 'team4',
    assignedAgentIds: ['mia', 'sera'],
    coords: { x: 30, y: 88 },
    incidentLog: '[실시간 감지] 홀로 여행 온 두 남녀가 야외 테라스에서 카메라 구도를 서로 찍어주며 호감 유발 중.',
    specialRules: '제주노을 광륜 현상으로 탄환 피격 시 환상적인 핑크빛 후광 형성.'
  }
];
