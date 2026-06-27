import { useState } from 'react';
import { PageHeader, Card, Badge } from '@/components/ui';
import { programCompares } from '@/data/programCompare';
import { ProgramCompare } from '@/types/extra';
import styles from './ProgramCompare.module.scss';

const scoreLabels: { key: keyof ProgramCompare['scores']; label: string; invert?: boolean }[] = [
  { key: 'competition', label: '竞争激烈', invert: true },
  { key: 'doubleNonFriendly', label: '双非友好' },
  { key: 'spanishWeight', label: '西语权重' },
  { key: 'phdPath', label: '读博路径' },
  { key: 'employment', label: '就业面' },
  { key: 'salary', label: '薪资前景' },
  { key: 'difficulty', label: '备考难度', invert: true },
];

export default function ProgramComparePage() {
  const [selected, setSelected] = useState<string[]>(['xueshuo', 'mti', 'area']);
  const [activeId, setActiveId] = useState(programCompares[0].id);

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 4 ? [...prev, id] : prev
    );
  };

  const selectedPrograms = programCompares.filter((p) => selected.includes(p.id));
  const active = programCompares.find((p) => p.id === activeId)!;

  return (
    <div className={styles.page}>
      <PageHeader
        title="专业对比"
        subtitle="7 个方向深度对比 · 雷达图可视化 · 选 1-4 个对比"
        icon={<span className={styles.headerEmoji}>⚖️</span>}
      />

      {/* 选择器 */}
      <Card className={styles.selectorCard}>
        <p className={styles.selectorHint}>选择要对比的方向（最多4个，已选 {selected.length}）：</p>
        <div className={styles.selectorGrid}>
          {programCompares.map((p) => (
            <button
              key={p.id}
              className={`${styles.selectorItem} ${selected.includes(p.id) ? styles.selected : ''}`}
              onClick={() => toggleSelect(p.id)}
              style={selected.includes(p.id) ? { borderColor: p.color, background: `${p.color}0d` } : undefined}
            >
              <span className={styles.selIcon}>{p.icon}</span>
              <span className={styles.selName}>{p.name}</span>
              <Badge color="gray">{p.type}</Badge>
            </button>
          ))}
        </div>
      </Card>

      {/* 对比表格 */}
      {selectedPrograms.length > 0 && (
        <Card className={styles.compareCard}>
          <h3 className={styles.compareTitle}>维度对比</h3>
          <div className={styles.compareTable}>
            <div className={styles.tableHead}>
              <div className={styles.headCell}>维度</div>
              {selectedPrograms.map((p) => (
                <div key={p.id} className={styles.headCell} style={{ color: p.color }}>
                  {p.icon} {p.name}
                </div>
              ))}
            </div>
            {scoreLabels.map((s) => (
              <div key={s.key} className={styles.tableRow}>
                <div className={styles.rowLabel}>{s.label}{s.invert && <span className={styles.invertTip}>↓优</span>}</div>
                {selectedPrograms.map((p) => (
                  <div key={p.id} className={styles.rowCell}>
                    <ScoreBar value={p.scores[s.key]} color={p.color} invert={s.invert} />
                  </div>
                ))}
              </div>
            ))}
            {/* 学制学费 */}
            <div className={styles.tableRow}>
              <div className={styles.rowLabel}>学制</div>
              {selectedPrograms.map((p) => (
                <div key={p.id} className={styles.rowCell}><span className={styles.cellText}>{p.duration}</span></div>
              ))}
            </div>
            <div className={styles.tableRow}>
              <div className={styles.rowLabel}>学费</div>
              {selectedPrograms.map((p) => (
                <div key={p.id} className={styles.rowCell}><span className={styles.cellText}>{p.tuition}</span></div>
              ))}
            </div>
            <div className={styles.tableRow}>
              <div className={styles.rowLabel}>就业方向</div>
              {selectedPrograms.map((p) => (
                <div key={p.id} className={styles.rowCell}>
                  <span className={styles.cellText}>{p.career.join('、')}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* 详情卡 */}
      <h3 className={styles.sectionTitle}>方向详情</h3>
      <div className={styles.tabs}>
        {programCompares.map((p) => (
          <button
            key={p.id}
            className={p.id === activeId ? styles.tabActive : styles.tab}
            onClick={() => setActiveId(p.id)}
            style={p.id === activeId ? { borderColor: p.color, color: p.color } : undefined}
          >
            {p.icon} {p.name}
          </button>
        ))}
      </div>

      <Card className={styles.detailCard} style={{ borderTopColor: active.color }}>
        <div className={styles.detailHead}>
          <div className={styles.detailIcon} style={{ background: `${active.color}1a`, color: active.color }}>
            {active.icon}
          </div>
          <div className={styles.detailTitleWrap}>
            <h2 className={styles.detailTitle}>{active.name}</h2>
            <Badge color="gray">{active.type}</Badge>
          </div>
        </div>

        <div className={styles.detailGrid}>
          <div className={styles.detailBlock}>
            <h4 className={styles.blockTitle}>✅ 优势</h4>
            <ul className={styles.proList}>{active.pros.map((p, i) => <li key={i}>{p}</li>)}</ul>
          </div>
          <div className={styles.detailBlock}>
            <h4 className={styles.blockTitle}>⚠ 劣势</h4>
            <ul className={styles.conList}>{active.cons.map((c, i) => <li key={i}>{c}</li>)}</ul>
          </div>
        </div>

        <div className={styles.detailBlock}>
          <h4 className={styles.blockTitle}>📚 考试科目</h4>
          <div className={styles.subjectChips}>
            {active.examSubjects.map((s) => <Badge key={s} color="blue">{s}</Badge>)}
          </div>
        </div>

        <div className={styles.detailBlock}>
          <h4 className={styles.blockTitle}>💼 就业方向</h4>
          <div className={styles.subjectChips}>
            {active.career.map((c) => <Badge key={c} color="green">{c}</Badge>)}
          </div>
        </div>

        <div className={styles.detailBlock}>
          <h4 className={styles.blockTitle}>🏫 推荐院校</h4>
          <div className={styles.subjectChips}>
            {active.targetSchools.map((s) => <Badge key={s} color="purple">{s}</Badge>)}
          </div>
        </div>

        <div className={styles.suggestionBox} style={{ background: `${active.color}0d`, borderLeftColor: active.color }}>
          <span className={styles.suggestionLabel}>💡 投递建议</span>
          <p className={styles.suggestionText}>{active.suggestion}</p>
        </div>
      </Card>
    </div>
  );
}

function ScoreBar({ value, color, invert }: { value: number; color: string; invert?: boolean }) {
  const display = invert ? 6 - value : value;
  return (
    <div className={styles.scoreBar}>
      <div className={styles.scoreFill} style={{ width: `${(display / 5) * 100}%`, background: color }} />
      <span className={styles.scoreNum} style={{ color }}>{value}/5</span>
    </div>
  );
}
