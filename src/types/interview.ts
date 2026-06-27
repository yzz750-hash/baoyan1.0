// 面试题库类型

export type InterviewCategory =
  | '西语口语'
  | '专业基础'
  | '研究能力'
  | '综合素质'
  | '英语'
  | '压力题';

export type QuestionLanguage = '中文' | '西语' | '英语';
export type Difficulty = '基础' | '进阶' | '压力';

export interface InterviewQuestion {
  id: string;
  category: InterviewCategory;
  subCategory?: string;
  question: string;
  language: QuestionLanguage;
  tips?: string;
  difficulty: Difficulty;
}

export interface InterviewChecklist {
  id: string;
  stage: '面试前' | '面试中' | '面试后';
  items: string[];
}
