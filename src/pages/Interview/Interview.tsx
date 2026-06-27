import { useState, useMemo } from 'react';
import { PageHeader, Card, Badge } from '@/components/ui';
import { interviewQuestions, interviewChecklist, mockPlan } from '@/data/interview';
import { InterviewCategory, Difficulty } from '@/types/interview';
import styles from './Interview.module.scss';

const categories: (InterviewCategory | '全部')[] = ['全部', '西语口语', '专业基础', '研究能力', '综合素质', '英语', '压力题'];
const difficulties: (Difficulty | '全部')[] = ['全部', '基础', '进阶', '压力'];

const catColors: Record<InterviewCategory, string> = {
  西语口语: '#ff9f0a',
  专业基础: '#0a84ff',
  研究能力: '#bf5af2',
  综合素质: '#34c759',
  英语: '#5ac8fa',
  压力题: '#ff3b30',
};

const diffColors: Record<Difficulty, 'green' | 'yellow' | 'red'> = {
  基础: 'green',
  进阶: 'yellow',
  压力: 'red',
};

export default function Interview() {
  const [cat, setCat] = useState<(typeof categories)[number]>('全部');
  const [diff, setDiff] = useState<(typeof difficulties)[number]>('全部');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return interviewQuestions.filter((q) => {
      if (cat !== '全部' && q.category !== cat) return false;
      if (diff !== '全部' && q.difficulty !== diff) return false;
      if (query && !q.question.includes(query) && !(q.subCategory && q.subCategory.includes(query))) return false;
      return true;
    });
  }, [cat, diff, query]);

  // 按分类分组
  const grouped = useMemo(() => {
    const map = new Map<InterviewCategory, typeof interviewQuestions>();
    filtered.forEach((q) => {
      if (!map.has(q.category)) map.set(q.category, []);
      map.get(q.category)!.push(q);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div className={styles.page}>
      <PageHeader
        title="面试题库"
        subtitle={`${interviewQuestions.length} 道真题 · 6 大分类 · 含西语/英语原文题`}
        icon={<span className={styles.headerEmoji}>🎤</span>}
      />

      {/* 统计 */}
      <div className={styles.statsRow}>
        {categories.slice(1).map((c) => {
          const count = interviewQuestions.filter((q) => q.category === c).length;
          return (
            <div key={c} className={styles.statPill} style={{ background: `${catColors[c as InterviewCategory]}14`, color: catColors[c as InterviewCategory] }}>
              <span className={styles.statNum}>{count}</span>
              <span className={styles.statName}>{c}</span>
            </div>
          );
        })}
      </div>

      {/* 筛选 */}
      <Card className={styles.filterCard}>
        <div className={styles.filterRow}>
          <span className={styles.filterLabel}>分类</span>
          <div className={styles.chips}>
            {categories.map((c) => (
              <button key={c} className={cat === c ? styles.chipActive : styles.chip} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.filterRow}>
          <span className={styles.filterLabel}>难度</span>
          <div className={styles.chips}>
            {difficulties.map((d) => (
              <button key={d} className={diff === d ? styles.chipActive : styles.chip} onClick={() => setDiff(d)}>
                {d}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.filterRow}>
          <input
            className={styles.searchInput}
            placeholder="搜索题目关键词…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </Card>

      {/* 题目列表（按分类分组） */}
      <div className={styles.questionGroups}>
        {grouped.map(([category, qs]) => (
          <Card key={category} className={styles.groupCard}>
            <div className={styles.groupHead}>
              <span className={styles.groupDot} style={{ background: catColors[category] }} />
              <h3 className={styles.groupTitle}>{category}</h3>
              <Badge color="gray">{qs.length} 题</Badge>
            </div>
            <div className={styles.questionList}>
              {qs.map((q) => (
                <div key={q.id} className={styles.questionItem}>
                  <div className={styles.qHead}>
                    <Badge color={diffColors[q.difficulty]}>{q.difficulty}</Badge>
                    {q.subCategory && <Badge color="gray">{q.subCategory}</Badge>}
                    <Badge color="blue">{q.language}</Badge>
                  </div>
                  <p className={styles.qText}>{q.question}</p>
                  {q.tips && (
                    <div className={styles.qTips}>
                      <span className={styles.tipsIcon}>💡</span>
                      <span>{q.tips}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        ))}
        {grouped.length === 0 && (
          <div className={styles.empty}>未找到匹配题目，请调整筛选条件</div>
        )}
      </div>

      {/* 面试技巧 Checklist */}
      <h3 className={styles.sectionTitle}>面试技巧清单</h3>
      <div className={styles.checklistGrid}>
        {interviewChecklist.map((c) => (
          <Card key={c.id} className={styles.checklistCard}>
            <div className={styles.checklistHead}>
              <h4 className={styles.checklistStage}>{c.stage}</h4>
            </div>
            <ul className={styles.checklistList}>
              {c.items.map((it, i) => (
                <li key={i}>
                  <span className={styles.checkIcon}>✓</span>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      {/* 模拟面试计划 */}
      <h3 className={styles.sectionTitle}>模拟面试练习计划</h3>
      <Card className={styles.mockCard}>
        <div className={styles.mockTimeline}>
          {mockPlan.map((m, i) => (
            <div key={i} className={styles.mockItem}>
              <div className={styles.mockRound}>{m.round}</div>
              <div className={styles.mockBody}>
                <div className={styles.mockTime}>{m.time}</div>
                <div className={styles.mockContent}>{m.content}</div>
                <div className={styles.mockMethod}>方式：{m.method}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
