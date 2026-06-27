// 文书类型（6版模板）

export type DocumentType =
  | '西语学硕'
  | '翻译硕士MTI'
  | '区域国别'
  | '新闻传播'
  | '外语教育'
  | '国际商务';

export interface DocumentSection {
  heading: string;
  content: string;
}

export interface DocumentTemplate {
  id: string;
  type: DocumentType;
  title: string;
  subtitle: string;
  narrativeLine: string; // 核心叙事线
  wordLimit: string;
  sections: DocumentSection[];
  tips: string[];
}
