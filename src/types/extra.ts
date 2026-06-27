// 专业对比类型（program-compare 页）
export interface ProgramCompare {
  id: string;
  name: string; // 西语学硕/MTI/区域国别/新闻传播/外语教育/国际商务/法律硕士
  icon: string;
  type: '学硕' | '专硕' | '交叉' | '跨保';
  color: string;
  // 多维度评分（1-5）
  scores: {
    competition: number; // 竞争激烈度（5=极激烈）
    doubleNonFriendly: number; // 双非友好度（5=最友好）
    spanishWeight: number; // 西语权重（5=核心）
    phdPath: number; // 读博路径清晰度
    employment: number; // 就业面
    salary: number; // 薪资前景
    difficulty: number; // 备考难度（5=最难）
  };
  // 关键属性
  duration: string; // 学制
  tuition: string; // 学费
  examSubjects: string[]; // 考试科目
  career: string[]; // 就业方向
  pros: string[]; // 优势
  cons: string[]; // 劣势
  targetSchools: string[]; // 推荐院校
  suggestion: string; // 投递建议
}

// 专业指导类型（major-guide 页）
export interface MajorGuide {
  id: string;
  name: string;
  icon: string;
  category: '本专业深造' | '跨专业保研';
  color: string;
  overview: string; // 概述
  applicable: string; // 适合人群
  preparation: MajorGuideStep[]; // 准备步骤
  timeline: string; // 关键时间点
  materials: string[]; // 所需材料
  faq: { q: string; a: string }[]; // 常见问题
}

export interface MajorGuideStep {
  stage: string;
  tasks: string[];
  duration: string;
}

// 成功案例类型（success-cases 页）
export interface SuccessCase {
  id: string;
  title: string;
  applicant: string; // 化名
  background: string; // 背景：双非/211/985
  school: string; // 本科院校
  major: string; // 本科专业
  gpa: string;
  rank: string;
  awards: string[]; // 荣誉
  targetSchool: string; // 录取院校
  targetMajor: string; // 录取专业
  path: '夏令营' | '预推免' | '九推';
  result: '录取' | '候补转正' | '未录取';
  story: string; // 经历故事
  keyFactors: string[]; // 成功关键因素
  tips: string[]; // 经验建议
  year: string; // 届别
  tags: string[];
}

// 待办详情扩展（todo-detail 页）
export interface TodoDetail {
  id: string;
  // 继承 Todo 基础字段
  title: string;
  description?: string;
  deadline?: string;
  completed: boolean;
  category: string;
  priority: string;
  phase: string;
  // 扩展
  steps?: string[]; // 拆解步骤
  resources?: { name: string; url?: string; type: '文档' | '链接' | '工具' }[]; // 相关资源
  notes?: string; // 个人笔记
  relatedTodos?: string[]; // 关联待办
  estimate?: string; // 预计耗时
}
