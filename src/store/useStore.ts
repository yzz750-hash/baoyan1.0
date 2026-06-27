import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Todo } from '@/types/todo';
import { initialTodos } from '@/data/todos';

interface AppState {
  todos: Todo[];
  toggleTodo: (id: string) => void;
  setTodoCompleted: (id: string, completed: boolean) => void;
  resetTodos: () => void;
  // 文书草稿持久化
  docDrafts: Record<string, string>;
  setDocDraft: (id: string, content: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      todos: initialTodos,
      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
        })),
      setTodoCompleted: (id, completed) =>
        set((state) => ({
          todos: state.todos.map((t) => (t.id === id ? { ...t, completed } : t)),
        })),
      resetTodos: () => set({ todos: initialTodos }),
      docDrafts: {},
      setDocDraft: (id, content) =>
        set((state) => ({ docDrafts: { ...state.docDrafts, [id]: content } })),
    }),
    {
      name: 'baoyan-store',
      version: 1,
    }
  )
);
