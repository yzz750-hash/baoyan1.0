// 评估类型（SWOT + 三方向对比 + 跨保路径）

export interface SwotAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface UserProfile {
  school: string;
  major: string;
  grade: string;
  gpa: string;
  rank: string;
  badges: string[];
  swot: SwotAnalysis;
}

export interface DirectionComparison {
  id: string;
  name: string;
  icon: string;
  competition: string; // 竞争程度
  doubleNonFriendly: string; // 双非友好度
  phdPath: string; // 读博路径
  career: string; // 就业方向
  spanishRequirement: string; // 西语要求
  color: string;
}

export interface AssessmentResult {
  swot: SwotAnalysis;
  directions: DirectionComparison[];
  crossMajorPaths: import('./university').CrossMajorPath[];
}
