import { useState, useEffect } from 'react';

// localStorage 持久化 hook（来自参考文档第九节，必须实现）
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // 忽略写入错误
    }
  }, [key, value]);

  return [value, setValue] as const;
}
