import { PageHeader, Card, Badge } from '@/components/ui';
import { userProfile, directions } from '@/data/assessment';
import { crossMajorPaths } from '@/data/universities';
import styles from './Assessment.module.scss';

export default function Assessment() {
  const swot = userProfile.swot;

  return (
    <div className={styles.page}>
      <PageHeader
        title="定位评估"
        subtitle="基于你的真实画像 · SWOT + 三方向 + 跨保路径"
        icon={<span className={styles.headerEmoji}>📊</span>}
      />

      {/* 用户画像 */}
      <Card className={styles.profileCard}>
        <div className={styles.profileHead}>
          <div className={styles.avatar}>{userProfile.major[0]}</div>
          <div>
            <h2 className={styles.profileName}>{userProfile.school ? userProfile.school + ' · ' : ''}{userProfile.major}</h2>
            <p className={styles.profileSub}>{userProfile.grade} · GPA {userProfile.gpa} · {userProfile.rank}</p>
          </div>
        </div>
        <div className={styles.badges}>
          {userProfile.badges.map((b) => (
            <Badge key={b} color="blue">{b}</Badge>
          ))}
        </div>
      </Card>

      {/* SWOT 矩阵 */}
      <h3 className={styles.sectionTitle}>SWOT 自我分析矩阵</h3>
      <div className={styles.swotMatrix}>
        <SwotCard title="S · 优势 Strengths" items={swot.strengths} color="#34c759" icon="💪" />
        <SwotCard title="W · 劣势 Weaknesses" items={swot.weaknesses} color="#ff3b30" icon="⚠" />
        <SwotCard title="O · 机会 Opportunities" items={swot.opportunities} color="#0a84ff" icon="🎯" />
        <SwotCard title="T · 威胁 Threats" items={swot.threats} color="#ff9f0a" icon="🚧" />
      </div>

      {/* 三方向对比 */}
      <h3 className={styles.sectionTitle}>三方向深度对比</h3>
      <div className={styles.dirCompare}>
        {directions.map((d) => (
          <Card key={d.id} className={styles.dirCard} style={{ borderTopColor: d.color }}>
            <div className={styles.dirHead}>
              <span className={styles.dirIcon} style={{ background: `${d.color}1a`, color: d.color }}>{d.icon}</span>
              <h4 className={styles.dirName}>{d.name}</h4>
            </div>
            <div className={styles.dirRows}>
              <DirRow label="竞争程度" value={d.competition} />
              <DirRow label="双非友好" value={d.doubleNonFriendly} />
              <DirRow label="读博路径" value={d.phdPath} />
              <DirRow label="就业方向" value={d.career} />
              <DirRow label="西语要求" value={d.spanishRequirement} />
            </div>
          </Card>
        ))}
      </div>

      {/* 跨保路径 */}
      <h3 className={styles.sectionTitle}>跨保路径（西语+）</h3>
      <div className={styles.crossGrid}>
        {crossMajorPaths.map((c) => (
          <Card key={c.id} className={styles.crossCard}>
            <div className={styles.crossHead}>
              <span className={styles.crossIcon}>{c.icon}</span>
              <h4 className={styles.crossName}>{c.name}</h4>
            </div>
            <p className={styles.crossDesc}>{c.description}</p>
            <div className={styles.crossRows}>
              <div className={styles.crossRow}>
                <span className={styles.crossLabel}>你的优势</span>
                <span className={styles.crossVal}>{c.advantage}</span>
              </div>
              <div className={styles.crossRow}>
                <span className={styles.crossLabel}>需补充</span>
                <span className={styles.crossVal}>{c.needSupply}</span>
              </div>
            </div>
            <div className={styles.schoolList}>
              <span className={styles.schoolTitle}>推荐院校</span>
              <div className={styles.schoolChips}>
                {c.schools.map((s) => (
                  <Badge key={s} color="purple">{s}</Badge>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* 战略建议 */}
      <Card className={styles.strategyCard}>
        <h3 className={styles.strategyTitle}>🎯 推荐策略</h3>
        <ul className={styles.strategyList}>
          <li><strong>主攻：</strong>西语学硕 + 区域国别研究双线推进，利用西班牙交换拿一手资料</li>
          <li><strong>保底：</strong>MTI 翻译硕士，双非友好度更高，名额相对充裕</li>
          <li><strong>跨保：</strong>法律硕士（涉外律师）作为差异化突破，西语稀缺性是核心优势</li>
          <li><strong>规避：</strong>清北等取消夏令营趋势的院校，重点投递有预推免/九推托底的学校</li>
        </ul>
      </Card>
    </div>
  );
}

function SwotCard({ title, items, color, icon }: { title: string; items: string[]; color: string; icon: string }) {
  return (
    <div className={styles.swotCard} style={{ borderTopColor: color }}>
      <div className={styles.swotHead}>
        <span className={styles.swotIcon}>{icon}</span>
        <span className={styles.swotTitle} style={{ color }}>{title}</span>
      </div>
      <ul className={styles.swotList}>
        {items.map((it, i) => (
          <li key={i}>
            <span className={styles.swotDot} style={{ background: color }} />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DirRow({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.dirRow}>
      <span className={styles.dirRowLabel}>{label}</span>
      <span className={styles.dirRowValue}>{value}</span>
    </div>
  );
}
