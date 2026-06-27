import { Link } from 'react-router-dom';
import { PageHeader, Card, Badge, ProgressBar, StatCard } from '@/components/ui';
import { useStore } from '@/store/useStore';
import { userProfile, directions } from '@/data/assessment';
import { universities } from '@/data/universities';
import { timelinePhases } from '@/data/todos';
import { useCountdown } from '@/hooks/useCountdown';
import styles from './Home.module.scss';

export default function Home() {
  const todos = useStore((s) => s.todos);
  const completed = todos.filter((t) => t.completed).length;
  const total = todos.length;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  const urgentTodos = todos
    .filter((t) => !t.completed && (t.priority === '高' || t.isUrgent))
    .slice(0, 5);

  // 距夏令营面试季（2027年6月26日，上外高翻院）
  const camp = useCountdown('2027-06-26T09:00:00');
  const campDays = camp.expired ? 0 : camp.days;

  // 当前阶段
  const now = new Date();
  const currentPhase = timelinePhases.find((p) => {
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    if (p.id === 'p1') return year === 2026 && month === 6;
    if (p.id === 'p2') return year === 2026 && (month === 7 || month === 8);
    if (p.id === 'p3') return year === 2026 && month >= 9;
    if (p.id === 'p4') return year === 2027 && month <= 3;
    if (p.id === 'p5') return year === 2027 && month >= 4 && month <= 6;
    if (p.id === 'p6') return year === 2027 && month >= 7;
    return false;
  }) || timelinePhases[0];

  const sprintCount = universities.filter((u) => u.level === '冲刺').length;
  const crossCount = universities.filter((u) => u.level === '跨保').length;

  return (
    <div className={styles.page}>
      <PageHeader
        title={`你好，未来的研究生`}
        subtitle="基于你的西语保研全程规划 · 数据截至 2026年6月"
        icon={<span className={styles.headerEmoji}>🎓</span>}
      />

      {/* 用户画像 */}
      <Card className={styles.profileCard} glass>
        <div className={styles.profileTop}>
          <div className={styles.avatarLg}>西</div>
          <div className={styles.profileInfo}>
            <div className={styles.profileLine}>
              <h2 className={styles.schoolName}>{userProfile.school || userProfile.major + ' · 保研规划'}</h2>
              <Badge color="blue" solid>{userProfile.rank}</Badge>
            </div>
            <p className={styles.profileMeta}>
              {userProfile.major} · {userProfile.grade} · GPA {userProfile.gpa}
            </p>
            <div className={styles.badges}>
              {userProfile.badges.map((b) => (
                <Badge key={b} color="blue">{b}</Badge>
              ))}
            </div>
          </div>
          <div className={styles.phaseTag} style={{ background: currentPhase.color }}>
            <span className={styles.phaseIcon}>{currentPhase.icon}</span>
            <div>
              <div className={styles.phaseLabel}>当前阶段</div>
              <div className={styles.phaseName}>{currentPhase.name}</div>
              <div className={styles.phasePeriod}>{currentPhase.period}</div>
            </div>
          </div>
        </div>
      </Card>

      {/* 统计卡 */}
      <div className={styles.statsGrid}>
        <StatCard
          label="整体进度"
          value={`${progress}%`}
          sub={`${completed} / ${total} 项任务`}
          color="#0a84ff"
          icon={<DotIcon color="#0a84ff" />}
        />
        <StatCard
          label="距夏令营面试季"
          value={campDays > 0 ? campDays : '已开始'}
          sub={campDays > 0 ? '天 · 上外三营 6.26' : '上外高翻院 6.26-30'}
          color="#ff3b30"
          icon={<DotIcon color="#ff3b30" />}
        />
        <StatCard
          label="冲刺院校"
          value={sprintCount}
          sub={`含 ${crossCount} 个跨保方向`}
          color="#ff9f0a"
          icon={<DotIcon color="#ff9f0a" />}
        />
        <StatCard
          label="待办高优先级"
          value={urgentTodos.length}
          sub="需立即关注"
          color="#bf5af2"
          icon={<DotIcon color="#bf5af2" />}
        />
      </div>

      <div className={styles.progressBlock}>
        <Card>
          <div className={styles.blockHead}>
            <h3 className={styles.blockTitle}>保研总进度</h3>
            <span className={styles.blockValue}>{progress}%</span>
          </div>
          <ProgressBar value={progress} />
          <div className={styles.phaseBars}>
            {timelinePhases.map((p) => {
              const phaseTodos = todos.filter((t) => t.phase === p.id);
              const done = phaseTodos.filter((t) => t.completed).length;
              const pct = phaseTodos.length ? Math.round((done / phaseTodos.length) * 100) : 0;
              return (
                <div key={p.id} className={styles.phaseBar}>
                  <div className={styles.phaseBarHead}>
                    <span style={{ color: p.color }}>{p.icon}</span>
                    <span className={styles.phaseBarName}>{p.name}</span>
                    <span className={styles.phaseBarPct}>{pct}%</span>
                  </div>
                  <ProgressBar value={pct} color={p.color} />
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div className={styles.mainGrid}>
        {/* SWOT */}
        <Card>
          <div className={styles.blockHead}>
            <h3 className={styles.blockTitle}>SWOT 自我分析</h3>
            <Link to="/assessment" className={styles.linkMore}>详细评估 →</Link>
          </div>
          <div className={styles.swotGrid}>
            <SwotBlock title="优势 S" items={userProfile.swot.strengths} color="#34c759" />
            <SwotBlock title="劣势 W" items={userProfile.swot.weaknesses} color="#ff3b30" />
            <SwotBlock title="机会 O" items={userProfile.swot.opportunities} color="#0a84ff" />
            <SwotBlock title="威胁 T" items={userProfile.swot.threats} color="#ff9f0a" />
          </div>
        </Card>

        {/* 三方向 */}
        <Card>
          <div className={styles.blockHead}>
            <h3 className={styles.blockTitle}>三方向对比</h3>
          </div>
          <div className={styles.dirList}>
            {directions.map((d) => (
              <div key={d.id} className={styles.dirItem}>
                <div className={styles.dirIcon} style={{ background: `${d.color}1a`, color: d.color }}>
                  <span>{d.icon}</span>
                </div>
                <div className={styles.dirBody}>
                  <div className={styles.dirName}>{d.name}</div>
                  <div className={styles.dirMeta}>竞争 {d.competition} · 双非 {d.doubleNonFriendly}</div>
                  <div className={styles.dirCareer}>{d.career}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* 近期待办 */}
      <Card className={styles.todoBlock}>
        <div className={styles.blockHead}>
          <h3 className={styles.blockTitle}>近期高优先级待办</h3>
          <Link to="/timeline" className={styles.linkMore}>全部时间线 →</Link>
        </div>
        <div className={styles.todoList}>
          {urgentTodos.length === 0 && (
            <p className={styles.allDone}>🎉 高优先级任务已全部完成！</p>
          )}
          {urgentTodos.map((t) => (
            <div key={t.id} className={styles.todoRow}>
              <span className={styles.todoDot} data-urgent={t.isUrgent} />
              <div className={styles.todoContent}>
                <span className={styles.todoTitle}>{t.title}</span>
                <div className={styles.todoTags}>
                  <Badge color="gray">{t.category}</Badge>
                  {t.deadline && <Badge color="red">{t.deadline}</Badge>}
                  {t.isUrgent && <Badge color="red" solid>紧急</Badge>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function SwotBlock({ title, items, color }: { title: string; items: string[]; color: string }) {
  return (
    <div className={styles.swotBlock} style={{ borderColor: `${color}33` }}>
      <div className={styles.swotTitle} style={{ color }}>{title}</div>
      <ul className={styles.swotList}>
        {items.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

function DotIcon({ color }: { color: string }) {
  return <span style={{ display: 'inline-block', width: 12, height: 12, borderRadius: '50%', background: color }} />;
}
