// 院校类型定义（融合项目A类型 + 项目B扩展字段）

export type UniLevel = '冲刺' | '重点' | '保底' | '跨保';
export type VerifyStatus = '✅已核实' | '📋待核实';
export type Availability = '✅' | '❌' | '📋';
export type FriendlyLevel = '友好' | '一般' | '较严';
export type UniType = '985' | '211' | '双一流' | '外语类' | '普通本科' | '智库';

export interface University {
  id: string;
  name: string;
  level: UniLevel;
  type: UniType;
  province: string;
  city: string;
  // 项目B新增字段 —— 方向可用性
  spanishMaster: Availability; // 西语学硕
  mti: Availability; // MTI
  areaStudies: Availability; // 区域国别
  hasSummerCamp: Availability;
  doubleNonFriendly: FriendlyLevel;
  recommendScore: number; // 推荐指数 1-5
  summerCampTime?: string;
  prePushTime?: string; // 预推免/报名时间
  quota?: string; // 推免名额
  verified: VerifyStatus;
  officialUrl: string;
  riskNote?: string;
  // 详情
  college: string; // 学院
  major: string; // 专业方向
  examForm?: string; // 考核形式
  materialsRequired?: string[];
  tags: string[];
  highlight?: string; // 亮点
  suggestion?: string; // 投递建议
}

// 跨保方向
export interface CrossMajorPath {
  id: string;
  name: string;
  icon: string;
  description: string;
  advantage: string; // 你的优势
  needSupply: string; // 需要补充
  schools: string[];
}
