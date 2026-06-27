import { Todo, TimelinePhase } from '@/types/todo';

// 时间线阶段（来自项目B 保研进度追踪表，个性化西语保研全程）
export const timelinePhases: TimelinePhase[] = [
  {
    id: 'p1',
    name: '立即行动期',
    period: '2026年6月',
    color: '#ff3b30',
    icon: '🔴',
    description: '期末结束后立即确认推免资格与目标清单',
    todoIds: ['t1', 't2', 't3', 't4', 't5', 't6', 't7'],
  },
  {
    id: 'p2',
    name: '出国前冲刺期',
    period: '2026年7-8月',
    color: '#ff9f0a',
    icon: '🟠',
    description: 'DELE考试、文书初稿、出国手续',
    todoIds: ['t8', 't9', 't10', 't11', 't12', 't13', 't14'],
  },
  {
    id: 'p3',
    name: '西班牙上学期',
    period: '2026年9-12月',
    color: '#ffd60a',
    icon: '🟡',
    description: '学业+语言+圣诞假期文书集中期',
    todoIds: ['t15', 't16', 't17', 't18', 't19', 't20', 't21', 't22', 't23'],
  },
  {
    id: 'p4',
    name: '投递准备期',
    period: '2027年1-3月',
    color: '#34c759',
    icon: '🟢',
    description: '文书定稿、推荐信、海投夏令营',
    todoIds: ['t24', 't25', 't26', 't27', 't28', 't29'],
  },
  {
    id: 'p5',
    name: '夏令营面试季',
    period: '2027年4-6月',
    color: '#0a84ff',
    icon: '🔵',
    description: '面试准备、夏令营参加、上外三营连投',
    todoIds: ['t30', 't31', 't32', 't33', 't34', 't35'],
  },
  {
    id: 'p6',
    name: '收尾确认期',
    period: '2027年7-9月',
    color: '#bf5af2',
    icon: '🟣',
    description: '夏令营复盘、预推免补投、九推确认',
    todoIds: ['t36', 't37', 't38', 't39'],
  },
];

export const initialTodos: Todo[] = [
  // P1 立即行动期
  { id: 't1', title: '期末考试结束后确认排名是否保持第1', category: '学业', priority: '高', phase: 'p1', completed: false, deadline: '2026-06-30' },
  { id: 't2', title: '找辅导员/教务确认专业推免名额数量', category: '关键节点', priority: '高', phase: 'p1', completed: false, deadline: '2026-06-30' },
  { id: 't3', title: '整理目标院校清单（参考全景报告）', category: '投递', priority: '高', phase: 'p1', completed: false },
  { id: 't4', title: '查询2026下半年DELE中国考点时间', category: '语言', priority: '中', phase: 'p1', completed: false },
  { id: 't5', title: '联系本科导师，沟通保研意向', category: '人脉', priority: '中', phase: 'p1', completed: false },
  { id: 't6', title: '关注保研公众号（保研人/保研岛/后保研HBY/外语保研岛）', category: '投递', priority: '低', phase: 'p1', completed: false },
  { id: 't7', title: '加入至少1个西语保研交流群', category: '人脉', priority: '低', phase: 'p1', completed: false },

  // P2 出国前冲刺期
  { id: 't8', title: '报名并参加DELE考试（最低B2，冲C1）', category: '语言', priority: '高', phase: 'p2', completed: false, deadline: '2026-08-31', isUrgent: true },
  { id: 't9', title: '大创项目完成结题', category: '学业', priority: '高', phase: 'p2', completed: false },
  { id: 't10', title: '论文翻译为西语版本', category: '学业', priority: '中', phase: 'p2', completed: false },
  { id: 't11', title: '所有证书扫描电子版（成绩单/专四/雅思/六级/获奖）', category: '材料', priority: '高', phase: 'p2', completed: false },
  { id: 't12', title: '查2026暑假竞赛机会并报名', category: '学业', priority: '低', phase: 'p2', completed: false },
  { id: 't13', title: '办理西班牙签证、选课等出国手续', category: '关键节点', priority: '高', phase: 'p2', completed: false, deadline: '2026-08-31' },
  { id: 't14', title: '文书初稿框架（个人陈述大纲+简历初稿）', category: '文书', priority: '中', phase: 'p2', completed: false },

  // P3 西班牙上学期
  { id: 't15', title: '选课策略执行（文学+翻译+区域研究）', category: '学业', priority: '高', phase: 'p3', completed: false },
  { id: 't16', title: '每门课确保 sobresaliente 以上', category: '学业', priority: '高', phase: 'p3', completed: false },
  { id: 't17', title: '锁定1位西班牙教授，每两周至少1次office hour', category: '人脉', priority: '高', phase: 'p3', completed: false },
  { id: 't18', title: 'DELE C1备考计划启动', category: '语言', priority: '高', phase: 'p3', completed: false },
  { id: 't19', title: '报名DELE C1（11月场或次年5月场）', category: '语言', priority: '高', phase: 'p3', completed: false },
  { id: 't20', title: '个人陈述版本A：西语学硕方向', category: '文书', priority: '高', phase: 'p3', completed: false },
  { id: 't21', title: '个人陈述版本B：MTI翻译硕士方向', category: '文书', priority: '高', phase: 'p3', completed: false },
  { id: 't22', title: '个人陈述版本C：国别与区域研究方向', category: '文书', priority: '高', phase: 'p3', completed: false },
  { id: 't23', title: '向西班牙教授正式提出推荐信请求', category: '人脉', priority: '中', phase: 'p3', completed: false },

  // P4 投递准备期
  { id: 't24', title: '文书最终定稿', category: '文书', priority: '高', phase: 'p4', completed: false, deadline: '2027-01-31' },
  { id: 't25', title: '拿到西班牙教授推荐信', category: '材料', priority: '高', phase: 'p4', completed: false },
  { id: 't26', title: '确认国内导师推荐信已备好', category: '材料', priority: '高', phase: 'p4', completed: false },
  { id: 't27', title: '整理各校夏令营报名截止时间表', category: '投递', priority: '高', phase: 'p4', completed: false },
  { id: 't28', title: '准备纸质材料（委托国内同学/家长协助）', category: '材料', priority: '中', phase: 'p4', completed: false },
  { id: 't29', title: '开始海投夏令营', category: '投递', priority: '高', phase: 'p4', completed: false, isUrgent: true },

  // P5 夏令营面试季
  { id: 't30', title: '跟进各校夏令营初审结果', category: '投递', priority: '高', phase: 'p5', completed: false },
  { id: 't31', title: '准备面试（西语+中文+英语）', category: '面试', priority: '高', phase: 'p5', completed: false },
  { id: 't32', title: '模拟面试至少3次', category: '面试', priority: '高', phase: 'p5', completed: false },
  { id: 't33', title: '确认网络设备能支持线上面试', category: '面试', priority: '中', phase: 'p5', completed: false },
  { id: 't34', title: '参加各校夏令营面试', category: '面试', priority: '高', phase: 'p5', completed: false, isUrgent: true },
  { id: 't35', title: '⚠️ 上外三营连投：高翻院+西方语系+区域国别院', category: '投递', priority: '高', phase: 'p5', completed: false, deadline: '2027-06-26', isUrgent: true },

  // P6 收尾确认期
  { id: 't36', title: '夏令营结果复盘', category: '关键节点', priority: '高', phase: 'p6', completed: false },
  { id: 't37', title: '拿到offer则确认意向+联系导师', category: '关键节点', priority: '高', phase: 'p6', completed: false },
  { id: 't38', title: '未拿到则准备预推免补投', category: '投递', priority: '中', phase: 'p6', completed: false },
  { id: 't39', title: '九推系统填报，最终确认录取', category: '关键节点', priority: '高', phase: 'p6', completed: false, deadline: '2027-09-30', isUrgent: true },
];
