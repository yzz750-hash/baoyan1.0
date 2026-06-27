import { ReactNode, CSSProperties } from 'react';
import styles from './ui.module.scss';

// 页面标题
export function PageHeader({ title, subtitle, icon }: { title: string; subtitle?: string; icon?: ReactNode }) {
  return (
    <header className={styles.pageHeader}>
      <div className={styles.headerLeft}>
        {icon && <div className={styles.headerIcon}>{icon}</div>}
        <div>
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
      </div>
    </header>
  );
}

// 卡片容器
export function Card({ children, className, onClick, glass, style }: { children: ReactNode; className?: string; onClick?: () => void; glass?: boolean; style?: CSSProperties }) {
  return (
    <div className={`${styles.card} ${glass ? styles.glass : ''} ${className || ''}`} onClick={onClick} style={style}>
      {children}
    </div>
  );
}

// 徽章/标签
type BadgeColor = 'blue' | 'green' | 'yellow' | 'red' | 'gray' | 'purple';
export function Badge({ children, color = 'gray', solid }: { children: ReactNode; color?: BadgeColor; solid?: boolean }) {
  return (
    <span className={`${styles.badge} ${styles[`b_${color}`]} ${solid ? styles.solid : ''}`}>
      {children}
    </span>
  );
}

// 进度条
export function ProgressBar({ value, max = 100, color }: { value: number; max?: number; color?: string }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className={styles.progressTrack}>
      <div
        className={styles.progressFill}
        style={{ width: `${pct}%`, background: color || 'linear-gradient(90deg, #0a84ff, #5ac8fa)' }}
      />
    </div>
  );
}

// 统计数字卡
export function StatCard({ label, value, sub, color, icon }: { label: string; value: ReactNode; sub?: string; color?: string; icon?: ReactNode }) {
  return (
    <div className={styles.statCard}>
      <div className={styles.statTop}>
        {icon && <div className={styles.statIcon} style={{ color: color || '#0a84ff' }}>{icon}</div>}
        <span className={styles.statLabel}>{label}</span>
      </div>
      <div className={styles.statValue} style={{ color: color }}>{value}</div>
      {sub && <span className={styles.statSub}>{sub}</span>}
    </div>
  );
}

// 折叠面板
import { useState } from 'react';
export function Accordion({ title, children, defaultOpen, badge }: { title: string; children: ReactNode; defaultOpen?: boolean; badge?: ReactNode }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className={styles.accordion}>
      <button className={styles.accHeader} onClick={() => setOpen(!open)}>
        <div className={styles.accTitleWrap}>
          <span className={styles.chevron} data-open={open}>‹</span>
          <span className={styles.accTitle}>{title}</span>
          {badge}
        </div>
      </button>
      {open && <div className={styles.accBody}>{children}</div>}
    </div>
  );
}

// 空状态
export function EmptyState({ text, icon }: { text: string; icon?: ReactNode }) {
  return (
    <div className={styles.empty}>
      {icon && <div className={styles.emptyIcon}>{icon}</div>}
      <p className={styles.emptyText}>{text}</p>
    </div>
  );
}
