import { useState } from 'react';
import { PageHeader, Card, Badge } from '@/components/ui';
import { majorGuides } from '@/data/majorGuide';
import styles from './MajorGuide.module.scss';

export default function MajorGuidePage() {
  const [activeId, setActiveId] = useState(majorGuides[0].id);
  const active = majorGuides.find((g) => g.id === activeId)!;

  return (
    <div className={styles.page}>
      <PageHeader
        title="专业指导"
        subtitle={`${majorGuides.length} 个方向 · 含本专业深造与跨保指南 · 时间线+材料+FAQ`}
        icon={<span className={styles.headerEmoji}>🧭</span>}
      />

      {/* 方向切换 */}
      <div className={styles.tabs}>
        {majorGuides.map((g) => (
          <button
            key={g.id}
            className={g.id === activeId ? styles.tabActive : styles.tab}
            onClick={() => setActiveId(g.id)}
            style={g.id === activeId ? { borderColor: g.color, color: g.color, background: `${g.color}0d` } : undefined}
          >
            <span className={styles.tabIcon}>{g.icon}</span>
            <span>{g.name}</span>
          </button>
        ))}
      </div>

      {/* 概述 */}
      <Card className={styles.overviewCard} style={{ borderTopColor: active.color }}>
        <div className={styles.overviewHead}>
          <div className={styles.overviewIcon} style={{ background: `${active.color}1a`, color: active.color }}>
            {active.icon}
          </div>
          <div>
            <h2 className={styles.overviewTitle}>{active.name}</h2>
            <Badge color="blue">{active.category}</Badge>
          </div>
        </div>
        <p className={styles.overviewText}>{active.overview}</p>
        <div className={styles.applicableBox} style={{ background: `${active.color}0d` }}>
          <span className={styles.applicableLabel}>👥 适合人群</span>
          <p className={styles.applicableText}>{active.applicable}</p>
        </div>
      </Card>

      {/* 准备步骤时间线 */}
      <Card className={styles.sectionCard}>
        <h3 className={styles.sectionTitle}>📅 准备步骤时间线</h3>
        <div className={styles.timeline}>
          {active.preparation.map((step, i) => (
            <div key={i} className={styles.timelineItem}>
              <div className={styles.timelineDot} style={{ background: active.color }} />
              {i < active.preparation.length - 1 && <div className={styles.timelineLine} />}
              <div className={styles.timelineContent}>
                <div className={styles.timelineHead}>
                  <span className={styles.timelineStage} style={{ color: active.color }}>{step.stage}</span>
                  <span className={styles.timelineDuration}>{step.duration}</span>
                </div>
                <ul className={styles.taskList}>
                  {step.tasks.map((t, j) => (
                    <li key={j} className={styles.taskItem}>
                      <span className={styles.taskDot}>•</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 关键时间点 */}
      <Card className={styles.sectionCard}>
        <h3 className={styles.sectionTitle}>⏰ 关键时间节点</h3>
        <div className={styles.keyTimeBox} style={{ background: `${active.color}0d`, borderLeftColor: active.color }}>
          <p className={styles.keyTimeText}>{active.timeline}</p>
        </div>
      </Card>

      {/* 所需材料 */}
      <Card className={styles.sectionCard}>
        <h3 className={styles.sectionTitle}>📋 所需材料</h3>
        <div className={styles.materialGrid}>
          {active.materials.map((m, i) => (
            <div key={i} className={styles.materialItem}>
              <span className={styles.materialIcon}>📄</span>
              <span className={styles.materialText}>{m}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* FAQ */}
      <Card className={styles.sectionCard}>
        <h3 className={styles.sectionTitle}>❓ 常见问题</h3>
        <div className={styles.faqList}>
          {active.faq.map((f, i) => (
            <div key={i} className={styles.faqItem}>
              <div className={styles.faqQ}>
                <span className={styles.faqQMark}>Q</span>
                <span>{f.q}</span>
              </div>
              <div className={styles.faqA}>
                <span className={styles.faqAMark}>A</span>
                <span>{f.a}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
