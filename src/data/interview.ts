import { InterviewQuestion, InterviewChecklist } from '@/types/interview';

// 面试题库（来自项目B 保研面试题库.md，80+题）
export const interviewQuestions: InterviewQuestion[] = [
  // 一、西语口语测试
  { id: 'q1', category: '西语口语', subCategory: '自我介绍', question: 'Preséntate brevemente.（请简单自我介绍）', language: '西语', difficulty: '基础', tips: '模板：姓名→学校→GPA/排名→交换经历→研究兴趣→为什么来这里' },
  { id: 'q2', category: '西语口语', subCategory: '即兴问答', question: '¿Por qué elegiste estudiar español?（为什么学西语？）', language: '西语', difficulty: '基础' },
  { id: 'q3', category: '西语口语', subCategory: '即兴问答', question: '¿Qué te pareció tu experiencia de intercambio en España?（西班牙交换感受？）', language: '西语', difficulty: '基础' },
  { id: 'q4', category: '西语口语', subCategory: '即兴问答', question: 'Háblame de tu libro favorito en español.（最喜欢的西语书？）', language: '西语', difficulty: '进阶' },
  { id: 'q5', category: '西语口语', subCategory: '即兴问答', question: '¿Cuál es tu autor hispanohablante favorito y por qué?（最喜欢的西语作家？）', language: '西语', difficulty: '进阶' },
  { id: 'q6', category: '西语口语', subCategory: '即兴问答', question: '¿Qué diferencias culturales notaste entre China y España?（中西文化差异？）', language: '西语', difficulty: '进阶' },
  { id: 'q7', category: '西语口语', subCategory: '即兴问答', question: '¿Qué opinas sobre la situación actual de América Latina?（对拉美现状的看法？）', language: '西语', difficulty: '进阶' },
  { id: 'q8', category: '西语口语', subCategory: '即兴问答', question: '¿Por qué quieres hacer un posgrado en lugar de trabajar?（为什么读研不工作？）', language: '西语', difficulty: '基础' },
  { id: 'q9', category: '西语口语', subCategory: '即兴问答', question: '¿Cuáles son tus fortalezas y debilidades?（你的优缺点？）', language: '西语', difficulty: '基础' },
  { id: 'q10', category: '西语口语', subCategory: '即兴问答', question: '¿Qué te gustaría investigar?（你想研究什么？）', language: '西语', difficulty: '进阶' },
  { id: 'q11', category: '西语口语', subCategory: '专业西语', question: '朗读一段西语文本并翻译（文学/新闻段落）', language: '西语', difficulty: '进阶' },
  { id: 'q12', category: '西语口语', subCategory: '专业西语', question: '用西语评论一段文学作品', language: '西语', difficulty: '进阶' },
  { id: 'q13', category: '西语口语', subCategory: '专业西语', question: '用西语解释一个语言学概念', language: '西语', difficulty: '进阶' },

  // 二、专业基础 - 西班牙文学
  { id: 'q14', category: '专业基础', subCategory: '西班牙文学', question: '简述西班牙文学的"黄金世纪"（Siglo de Oro）时期', language: '中文', difficulty: '基础' },
  { id: 'q15', category: '专业基础', subCategory: '西班牙文学', question: '说出3位西班牙重要作家及其代表作', language: '中文', difficulty: '基础' },
  { id: 'q16', category: '专业基础', subCategory: '西班牙文学', question: '《堂吉诃德》的文学史意义？', language: '中文', difficulty: '进阶' },
  { id: 'q17', category: '专业基础', subCategory: '西班牙文学', question: '98一代（Generación del 98）有哪些代表人物？', language: '中文', difficulty: '进阶' },
  { id: 'q18', category: '专业基础', subCategory: '西班牙文学', question: '27一代（Generación del 27）的诗歌特点？', language: '中文', difficulty: '进阶' },
  { id: 'q19', category: '专业基础', subCategory: '西班牙文学', question: '当代西班牙文学有哪些值得关注的作家？', language: '中文', difficulty: '进阶' },

  // 二、专业基础 - 拉美文学
  { id: 'q20', category: '专业基础', subCategory: '拉美文学', question: '拉美"文学爆炸"（Boom Latinoamericano）是什么？', language: '中文', difficulty: '基础' },
  { id: 'q21', category: '专业基础', subCategory: '拉美文学', question: '马尔克斯的魔幻现实主义特征？', language: '中文', difficulty: '进阶' },
  { id: 'q22', category: '专业基础', subCategory: '拉美文学', question: '博尔赫斯的创作风格？', language: '中文', difficulty: '进阶' },
  { id: 'q23', category: '专业基础', subCategory: '拉美文学', question: '说出你熟悉的3位拉美作家及其作品', language: '中文', difficulty: '基础' },
  { id: 'q24', category: '专业基础', subCategory: '拉美文学', question: '略萨的小说有什么特点？', language: '中文', difficulty: '进阶' },

  // 二、专业基础 - 语言学
  { id: 'q25', category: '专业基础', subCategory: '语言学', question: '索绪尔的结构主义语言学核心观点', language: '中文', difficulty: '进阶' },
  { id: 'q26', category: '专业基础', subCategory: '语言学', question: '能指（significante）和所指（significado）的区别', language: '中文', difficulty: '进阶' },
  { id: 'q27', category: '专业基础', subCategory: '语言学', question: '语言符号的任意性是什么意思？', language: '中文', difficulty: '进阶' },
  { id: 'q28', category: '专业基础', subCategory: '语言学', question: '共时语言学与历时语言学的区别', language: '中文', difficulty: '进阶' },
  { id: 'q29', category: '专业基础', subCategory: '语言学', question: '什么是语用学？举一个语用现象的例子', language: '中文', difficulty: '进阶' },

  // 二、专业基础 - 翻译理论
  { id: 'q30', category: '专业基础', subCategory: '翻译理论', question: '你了解的翻译理论有哪些？（奈达功能对等、纽马克语义翻译vs交际翻译）', language: '中文', difficulty: '进阶' },
  { id: 'q31', category: '专业基础', subCategory: '翻译理论', question: '直译和意译的取舍原则？', language: '中文', difficulty: '基础' },
  { id: 'q32', category: '专业基础', subCategory: '翻译理论', question: '翻译中的"归化"和"异化"（Venuti）是什么意思？', language: '中文', difficulty: '进阶' },
  { id: 'q33', category: '专业基础', subCategory: '翻译理论', question: '中西翻译中最常见的难点是什么？举例说明', language: '中文', difficulty: '进阶' },
  { id: 'q34', category: '专业基础', subCategory: '翻译理论', question: '你怎么理解"译者的主体性"？', language: '中文', difficulty: '进阶' },

  // 三、研究能力
  { id: 'q35', category: '研究能力', subCategory: '研究计划', question: '请用2分钟介绍你的研究计划', language: '中文', difficulty: '进阶' },
  { id: 'q36', category: '研究能力', subCategory: '研究计划', question: '为什么选择这个题目？有什么个人经历驱动？', language: '中文', difficulty: '进阶' },
  { id: 'q37', category: '研究能力', subCategory: '研究计划', question: '这个研究的创新点在哪里？', language: '中文', difficulty: '进阶' },
  { id: 'q38', category: '研究能力', subCategory: '研究计划', question: '你计划用什么研究方法？为什么？', language: '中文', difficulty: '进阶' },
  { id: 'q39', category: '研究能力', subCategory: '研究计划', question: '你的研究与现有研究有什么不同？', language: '中文', difficulty: '进阶' },
  { id: 'q40', category: '研究能力', subCategory: '研究计划', question: '你觉得这个研究中最大的困难是什么？', language: '中文', difficulty: '进阶' },
  { id: 'q41', category: '研究能力', subCategory: '研究计划', question: '如果结论与你的预期相反，怎么办？', language: '中文', difficulty: '压力' },
  { id: 'q42', category: '研究能力', subCategory: '研究计划', question: '你的样本/数据从哪里来？', language: '中文', difficulty: '进阶' },
  { id: 'q43', category: '研究能力', subCategory: '科研经历', question: '介绍一下你的大创项目，你具体做了什么？', language: '中文', difficulty: '基础' },
  { id: 'q44', category: '研究能力', subCategory: '科研经历', question: '你的论文主要解决了什么问题？', language: '中文', difficulty: '基础' },
  { id: 'q45', category: '研究能力', subCategory: '科研经历', question: '你在科研中遇到的最大挑战是什么？', language: '中文', difficulty: '进阶' },
  { id: 'q46', category: '研究能力', subCategory: '科研经历', question: '你如何评价自己的科研能力？', language: '中文', difficulty: '进阶' },

  // 四、综合素质
  { id: 'q47', category: '综合素质', subCategory: '动机类', question: '为什么选择我们学校/我们专业？', language: '中文', difficulty: '基础', tips: '准备时要做功课：了解该校该专业的特色方向、知名教授、课程设置' },
  { id: 'q48', category: '综合素质', subCategory: '动机类', question: '为什么想读研而不是直接工作？', language: '中文', difficulty: '基础' },
  { id: 'q49', category: '综合素质', subCategory: '动机类', question: '我们学校/这个专业最吸引你的是什么？', language: '中文', difficulty: '基础' },
  { id: 'q50', category: '综合素质', subCategory: '动机类', question: '你还报了哪些学校？如果都被录取了选哪个？', language: '中文', difficulty: '压力' },
  { id: 'q51', category: '综合素质', subCategory: '规划类', question: '研究生阶段有什么规划？', language: '中文', difficulty: '基础' },
  { id: 'q52', category: '综合素质', subCategory: '规划类', question: '毕业后想做什么？读博还是就业？', language: '中文', difficulty: '基础' },
  { id: 'q53', category: '综合素质', subCategory: '规划类', question: '你理想中的研究方向是什么？', language: '中文', difficulty: '进阶' },
  { id: 'q54', category: '综合素质', subCategory: '规划类', question: '5年后你希望自己在哪里做什么？', language: '中文', difficulty: '进阶' },
  { id: 'q55', category: '综合素质', subCategory: '自我认知', question: '用三个词形容你自己', language: '中文', difficulty: '基础' },
  { id: 'q56', category: '综合素质', subCategory: '自我认知', question: '你最大的优点和缺点是什么？', language: '中文', difficulty: '基础' },
  { id: 'q57', category: '综合素质', subCategory: '自我认知', question: '大学四年最大的收获是什么？', language: '中文', difficulty: '基础' },
  { id: 'q58', category: '综合素质', subCategory: '自我认知', question: '你如何应对压力和挫折？', language: '中文', difficulty: '进阶' },
  { id: 'q59', category: '综合素质', subCategory: '自我认知', question: '你在团队中通常扮演什么角色？', language: '中文', difficulty: '进阶' },
  { id: 'q60', category: '综合素质', subCategory: '行业视野', question: '中国和西班牙语国家的关系前景如何？', language: '中文', difficulty: '进阶' },
  { id: 'q61', category: '综合素质', subCategory: '行业视野', question: '"一带一路"中西语人才需要哪些能力？', language: '中文', difficulty: '进阶' },
  { id: 'q62', category: '综合素质', subCategory: '行业视野', question: 'AI翻译越来越强，翻译专业还有前景吗？', language: '中文', difficulty: '压力' },
  { id: 'q63', category: '综合素质', subCategory: '行业视野', question: '你对区域国别研究这个新兴学科有什么理解？', language: '中文', difficulty: '进阶' },
  { id: 'q64', category: '综合素质', subCategory: '行业视野', question: '最近关注到的中西/中拉关系新闻？', language: '中文', difficulty: '进阶' },

  // 五、英语
  { id: 'q65', category: '英语', question: 'Please introduce yourself in English.（英语自我介绍1分钟）', language: '英语', difficulty: '基础' },
  { id: 'q66', category: '英语', question: 'Why did you choose our university?', language: '英语', difficulty: '基础' },
  { id: 'q67', category: '英语', question: 'What are your research interests?', language: '英语', difficulty: '进阶' },
  { id: 'q68', category: '英语', question: 'How do you see the future of Spanish-China relations?', language: '英语', difficulty: '进阶' },
  { id: 'q69', category: '英语', question: "What's your favorite book and why?", language: '英语', difficulty: '基础' },

  // 六、压力防御题
  { id: 'q70', category: '压力题', question: '双非背景 vs 清北复交优势在哪？', language: '中文', difficulty: '压力', tips: '不要回避双非身份，用"主动寻找学术给养"的韧性反转为优势' },
  { id: 'q71', category: '压力题', question: '你的普刊论文最大硬伤是什么？', language: '中文', difficulty: '压力', tips: '诚实承认含金量有限，强调研究实质与STAR法则重写' },
  { id: 'q72', category: '压力题', question: '出国交换期间如何保证国内保研进度？', language: '中文', difficulty: '压力', tips: '展示时间管理计划：白天上课、晚间文书、周末复盘' },
  { id: 'q73', category: '压力题', question: '如果夏令营全部被拒怎么办？', language: '中文', difficulty: '压力', tips: '表达有预推免和九推托底，心态稳健' },
  { id: 'q74', category: '压力题', question: '你觉得自己最大的短板是什么？怎么补？', language: '中文', difficulty: '压力' },

  // 七、反转提问
  { id: 'q75', category: '综合素质', subCategory: '反转提问', question: '贵校西语方向近年的毕业生主要去向？', language: '中文', difficulty: '基础', tips: '高质量反问，体现就业关注' },
  { id: 'q76', category: '综合素质', subCategory: '反转提问', question: '研究生阶段是否有海外联合培养机会？', language: '中文', difficulty: '基础', tips: '体现国际化视野' },
  { id: 'q77', category: '综合素质', subCategory: '反转提问', question: '导师组目前的主要研究方向和在读课题？', language: '中文', difficulty: '进阶', tips: '体现对导师组的功课' },
  { id: 'q78', category: '综合素质', subCategory: '反转提问', question: '西语+区域国别交叉方向的课程设置？', language: '中文', difficulty: '进阶', tips: '体现交叉学科兴趣' },
];

// 面试技巧 Checklist
export const interviewChecklist: InterviewChecklist[] = [
  {
    id: 'c1',
    stage: '面试前',
    items: [
      '提前测试网络和设备（尤其是你在西班牙时）',
      '准备安静的面试环境',
      '穿着得体（衬衫即可，不必正装）',
      '准备纸笔备用',
      '手机静音，关闭通知',
    ],
  },
  {
    id: 'c2',
    stage: '面试中',
    items: [
      '保持微笑，眼神接触（看摄像头，不是屏幕）',
      '语速适中，不要太快',
      '遇到不会的问题，诚实说"这部分我了解不够深入"，但尝试给出相关思考',
      '每个回答都要有逻辑：观点→论据→总结',
      '西语问答要自信——你的西语水平够用',
    ],
  },
  {
    id: 'c3',
    stage: '面试后',
    items: [
      '24小时内发感谢邮件给面试老师（简短即可）',
      '记录面试中被问到的问题，为下一场做准备',
      '不要过度复盘——每场面试都是独立的',
    ],
  },
];

// 模拟面试练习计划
export const mockPlan = [
  { round: '第1次', time: '2027年4月', content: '西语自我介绍+基础问答', method: '自己录音回听' },
  { round: '第2次', time: '2027年5月', content: '中文专业题+研究计划答辩', method: '找同学互练' },
  { round: '第3次', time: '2027年5月', content: '全真模拟（三语+全套）', method: '找老师/学长学姐' },
  { round: '第4次+', time: '每次面试前', content: '针对该校特点复习', method: '聚焦薄弱环节' },
];
