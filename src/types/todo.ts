// 待办与时间线类型

export type TodoCategory =
  | '学业'
  | '语言'
  | '文书'
  | '材料'
  | '投递'
  | '面试'
  | '关键节点'
  | '人脉';

export type Priority = '高' | '中' | '低';

export interface Todo {
  id: string;
  title: string;
  description?: string;
  deadline?: string;
  completed: boolean;
  category: TodoCategory;
  priority: Priority;
  phase: string; // 所属阶段
  isUrgent?: boolean;
}

// 时间线阶段
export interface TimelinePhase {
  id: string;
  name: string;
  period: string;
  color: string;
  icon: string;
  description: string;
  todoIds: string[];
}
