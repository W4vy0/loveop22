export type StatusIndicator = '⚪' | '🔴' | '🔵';

export type TeamId = 'team1' | 'team2' | 'team3' | 'team4' | 'team5';

export interface Agent {
  id: string;
  code: string;
  name: string;
  age: number;
  gender: '남' | '여';
  mbti: string;
  teamId: TeamId;
  teamName: string;
  mainWeapon: string;
  personality: string[];
  eyeColor: string;
  hairStyle: string;
  outfit: string;
  height: number;
  bodyType: string; // e.g. 큰가슴, 적당한가슴, 작은가슴, 캐주얼 등
  imageCode: string;
  imageDefaultNum: number;
  imageUrl: string;
  description: string;
  quote: string;
  stats: {
    accuracy: number;
    tactics: number;
    empathy: number;
    speed: number;
  };
  preferredAmmo: string;
  assignedRegion?: string;
  status: StatusIndicator;
}

export interface TeamInfo {
  id: TeamId;
  name: string;
  weapon: string;
  role: string;
  description: string;
  color: string;
  borderColor: string;
  bgGlow: string;
}

export interface Hotspot {
  id: string;
  name: string;
  region: string;
  city: string;
  themeColor: string; // hex
  themeBorder: string;
  themeBg: string;
  loveGauge: number; // 0 to 100
  crisisLevel: '보통' | '주의' | '경계' | '심각';
  description: string;
  assignedTeamId: TeamId;
  assignedAgentIds: string[];
  coords: { x: number; y: number }; // Percentage for map placement
  incidentLog: string;
  specialRules?: string;
}

export interface UserProfile {
  name: string;
  age: number;
  gender: '남' | '여';
  team: string;
  mainWeapon: string;
  inventory: string[];
}

export interface HUDState {
  turn: number;
  lunarDate: string;
  time: string;
  location: string;
  houseStatus: boolean; // 🏠
  sexTrigger: StatusIndicator;
}
