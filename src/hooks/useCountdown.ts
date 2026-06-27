import { useState, useEffect } from 'react';

// 倒计时 hook（避免 BUG6：日期格式化边界，先判断 diff<0）
export function useCountdown(target: string) {
  const targetTime = new Date(target).getTime();

  const calc = () => {
    const now = Date.now();
    const diff = targetTime - now;
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true, diff: 0 };
    }
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      expired: false,
      diff,
    };
  };

  const [remaining, setRemaining] = useState(calc);

  useEffect(() => {
    const timer = setInterval(() => setRemaining(calc()), 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return remaining;
}
