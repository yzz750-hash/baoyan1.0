import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader, Card, Badge, ProgressBar } from '@/components/ui';
import { useStore } from '@/store/useStore';
import { timelinePhases } from '@/data/todos';
import { TodoCategory } from '@/types/todo';
import styles from './Timeline.module.scss';

const categoryColors: Record<TodoCategory, string> = {
  学业: '#0a84ff',
  语言: '#5ac8fa',
  文书: '#bf5af2',
  材料: '#ff9f0a',
  投递: '#34c759',
  面试: '#ff3b30',
  关键节点: '#ff3b30',
  人脉: '#8e8e93',
};

export default function Timeline() {
  const todos = useStore((s) => s.todos);
  const toggleTodo = useStore((s) => s.toggleTodo);
  const resetTodos = useStore((s) => s.resetTodos);
  const [activePhase, setActivePhase] = useState(timelinePhases[0].id);
  const [filterCat, setFilterCat] = useState<TodoCategory | '全部'>('全部');

  const completed = todos.filter((t) => t.completed).length;
  const total = todos.length;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  const cats: (TodoCategory | '全部')[] = ['全部', '学业', '语言', '文书', '材料', '投递', '面试', '关键节点', '人脉'];

  const phaseTodos = todos.filter((t) => t.phase === activePhase && (filterCat === '全部' || t.category === filterCat));
  const phase = timelinePhases.find((p) => p.id === activePhase)!;
  const phaseDone = phaseTodos.filter((t) => t.completed).length;

  return (
    <div className={styles.page}>
      <PageHeader
        title="时间线"
        subtitle="6个阶段 · 全程任务管理 · 进度自动保存"
        icon={<span className={styles.headerEmoji}>📅</span>}
      />

      {/* 总进度 */}
      <Card className={styles.overviewCard}>
        <div className={styles.overviewHead}>
          <h3 className={styles.overviewTitle}>整体进度</h3>
          <button className={styles.resetBtn} onClick={() => { if (confirm('确定重置所有任务进度？')) resetTodos(); }}>
            重置
          </button>
        </div>
        <div className={styles.overviewBar}>
          <ProgressBar value={progress} />
          <span className={styles.overviewPct}>{progress}%</span>
        </div>
        <p className={styles.overviewMeta}>已完成 {completed} / {total} 项任务</p>
      </Card>

      {/* 阶段时间轴 */}
      <div className={styles.timelineWrap}>
        <div className={styles.timelineLine} />
        <div className={styles.phases}>
          {timelinePhases.map((p) => {
            const pTodos = todos.filter((t) => t.phase === p.id);
            const pDone = pTodos.filter((t) => t.completed).length;
            const pPct = pTodos.length ? Math.round((pDone / pTodos.length) * 100) : 0;
            const isActive = p.id === activePhase;
            return (
              <button
                key={p.id}
                className={`${styles.phaseNode} ${isActive ? styles.phaseActive : ''}`}
                onClick={() => setActivePhase(p.id)}
              >
                <div className={styles.phaseDot} style={{ background: p.color, boxShadow: isActive ? `0 0 0 6px ${p.color}33` : 'none' }}>
                  <span>{p.icon}</span>
                </div>
                <div className={styles.phaseInfo}>
                  <span className={styles.phaseTitle}>{p.name}</span>
                  <span className={styles.phasePeriod}>{p.period}</span>
                  <span className={styles.phasePct} style={{ color: p.color }}>{pPct}%</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 当前阶段详情 */}
      <Card className={styles.phaseDetail}>
        <div className={styles.detailHead} style={{ borderLeftColor: phase.color }}>
          <div>
            <h2 className={styles.detailTitle}>
              <span>{phase.icon}</span> {phase.name}
            </h2>
            <p className={styles.detailDesc}>{phase.description}</p>
          </div>
          <Badge color="blue">{phaseDone}/{phaseTodos.length} 完成</Badge>
        </div>

        {/* 分类筛选 */}
        <div className={styles.catFilter}>
          {cats.map((c) => (
            <button
              key={c}
              className={filterCat === c ? styles.catActive : styles.catChip}
              onClick={() => setFilterCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* 任务列表 */}
        <div className={styles.todoList}>
          {phaseTodos.map((t) => (
            <label key={t.id} className={`${styles.todoItem} ${t.completed ? styles.todoDone : ''}`}>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleTodo(t.id)}
                className={styles.checkbox}
              />
              <div className={styles.todoBody}>
                <div className={styles.todoTitleRow}>
                  <span className={styles.todoTitle}>{t.title}</span>
                  {t.isUrgent && <Badge color="red" solid>紧急</Badge>}
                </div>
                {t.description && <p className={styles.todoDesc}>{t.description}</p>}
                <div className={styles.todoMeta}>
                  <span className={styles.catTag} style={{ background: `${categoryColors[t.category]}1a`, color: categoryColors[t.category] }}>
                    {t.category}
                  </span>
                  <span className={styles.prioTag} data-p={t.priority}>{t.priority}优先级</span>
                  {t.deadline && <span className={styles.deadline}>截止 {t.deadline}</span>}
                  <Link to={`/timeline/${t.id}`} className={styles.detailLink} onClick={(e) => e.stopPropagation()}>详情 →</Link>
                </div>
              </div>
            </label>
          ))}
          {phaseTodos.length === 0 && (
            <p className={styles.emptyCat}>该分类暂无任务</p>
          )}
        </div>
      </Card>
    </div>
  );
}
