import { UserProfile, DirectionComparison } from '@/types/assessment';

// 用户画像（来自项目B 2027-保研准备计划.md）
export const userProfile: UserProfile = {
  school: '',
  major: '西班牙语',
  grade: '大二',
  gpa: '4.2/5.0',
  rank: '专业第1',
  badges: ['GPA 4.2 专业第1', '专四优秀', '雅思 7.0', '英语六级 560', '有论文+大创', '西班牙交换'],
  swot: {
    strengths: [
      'GPA 专业第1（4.2/5.0），学业成绩突出',
      '专四优秀，语言基础扎实',
      '即将赴西班牙交换一年，具备海外经历',
      '已有论文发表 + 省级大创项目主持经验',
      '雅思 7.0 + 英语六级 560，双语能力强',
    ],
    weaknesses: [
      '双非院校背景，部分名校有门槛',
      '普刊含金量有限，缺少高水平竞赛',
      'DELE C1 尚未取得（目标C1）',
      '科研深度仍需提升，缺少SSCI/AHCI',
    ],
    opportunities: [
      '区域国别学为新兴学科，竞争相对较小',
      '上外2026年官宣扩大西班牙语招生规模',
      '双非专业第1在多校接受度较好',
      '西班牙交换可拿C1+一手调研资料',
      '华东师大2027新设外语教育学（含西语）',
    ],
    threats: [
      '部分名校双非门槛收紧',
      '西语学硕名额整体较少',
      '清北有取消夏令营趋势',
      '出国期间时间管理挑战大',
      '中山/湖南师大2026年未明确西语方向',
    ],
  },
};

// 三方向对比（来自项目B）
export const directions: DirectionComparison[] = [
  {
    id: 'xueshuo',
    name: '西语学硕',
    icon: '📖',
    competition: '极激烈',
    doubleNonFriendly: '一般',
    phdPath: '清晰（可直博）',
    career: '高校教学 / 学术研究',
    spanishRequirement: 'DELE C1 + 文学语言学功底',
    color: '#ff3b30',
  },
  {
    id: 'mti',
    name: '翻译硕士MTI',
    icon: '🔤',
    competition: '中等',
    doubleNonFriendly: '较好',
    phdPath: '较难（专硕导向）',
    career: '政府 / 企业 / 自由译员',
    spanishRequirement: '专四优秀 + 翻译实践',
    color: '#0a84ff',
  },
  {
    id: 'area',
    name: '区域国别研究',
    icon: '🌍',
    competition: '相对较小',
    doubleNonFriendly: '较好',
    phdPath: '可以（多校设博士点）',
    career: '智库 / 国际组织 / 涉外部门',
    spanishRequirement: '西语 + 跨学科视野',
    color: '#34c759',
  },
];