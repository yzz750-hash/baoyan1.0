import { useParams, Link } from 'react-router-dom';
import { PageHeader, Card, Badge, ProgressBar } from '@/components/ui';
import { universities } from '@/data/universities';
import { useCountdown } from '@/hooks/useCountdown';
import styles from './UniversityDetail.module.scss';

export default function UniversityDetail() {
  const { id } = useParams();
  const u = universities.find((x) => x.id === id);
  // Hooks 必须在 early return 之前调用，避免违反 React Hooks 规则
  const countdown = useCountdown('2026-09-01T00:00:00');

  if (!u) {
    return (
      <div className={styles.page}>
        <PageHeader title="未找到该院校" subtitle="请返回院校库重新选择" />
        <Link to="/universities" className={styles.back}>← 返回院校库</Link>
      </div>
    );
  }

  const levelColor = u.level === '冲刺' ? '#ff3b30' : u.level === '重点' ? '#ff9f0a' : u.level === '保底' ? '#34c759' : '#5ac8fa';
  const friendlyColor = u.doubleNonFriendly === '友好' ? '#34c759' : u.doubleNonFriendly === '一般' ? '#ff9f0a' : '#ff3b30';

  return (
    <div className={styles.page}>
      <Link to="/universities" className={styles.back}>← 返回院校库</Link>

      <PageHeader
        title={u.name}
        subtitle={`${u.college} · ${u.major}`}
        icon={<span className={styles.headerEmoji} style={{ background: `${levelColor}1a`, color: levelColor }}>{u.level[0]}</span>}
      />

      <div className={styles.topGrid}>
        <Card className={styles.heroCard}>
          <div className={styles.heroTags}>
            <span className={styles.heroTag} style={{ background: levelColor, color: '#fff' }}>{u.level}</span>
            <Badge color="gray">{u.type}</Badge>
            <Badge color="gray">{u.province} · {u.city}</Badge>
            <Badge color={u.verified === '✅已核实' ? 'green' : 'yellow'}>{u.verified}</Badge>
          </div>
          <div className={styles.heroMeta}>
            <MetaBox label="双非友好度" value={u.doubleNonFriendly} color={friendlyColor} />
            <MetaBox label="推荐指数" value={'★'.repeat(u.recommendScore)} color="#ff9f0a" />
            <MetaBox label="推免名额" value={u.quota || '—'} />
            <MetaBox label="报名时间" value={u.prePushTime || '—'} />
            {u.summerCampTime && <MetaBox label="夏令营时间" value={u.summerCampTime} />}
          </div>
        </Card>

        <Card className={styles.countdownCard}>
          <div className={styles.cdLabel}>距预推免季</div>
          <div className={styles.cdValue}>{countdown.expired ? '已截止' : countdown.days}</div>
          <div className={styles.cdUnit}>{countdown.expired ? '' : '天'}</div>
          <ProgressBar value={Math.max(0, 100 - countdown.days)} max={100} />
          <p className={styles.cdHint}>9月初多数院校开放预推免报名</p>
        </Card>
      </div>

      {/* 方向可用性 */}
      <Card className={styles.section}>
        <h3 className={styles.sectionTitle}>方向可用性</h3>
        <div className={styles.availGrid}>
          <AvailCell label="西语学硕" v={u.spanishMaster} />
          <AvailCell label="翻译硕士MTI" v={u.mti} />
          <AvailCell label="区域国别研究" v={u.areaStudies} />
          <AvailCell label="夏令营" v={u.hasSummerCamp} />
        </div>
      </Card>

      {/* 考核形式 */}
      {u.examForm && (
        <Card className={styles.section}>
          <h3 className={styles.sectionTitle}>考核形式</h3>
          <p className={styles.sectionText}>{u.examForm}</p>
        </Card>
      )}

      {/* 投递建议 */}
      {u.suggestion && (
        <Card className={styles.section}>
          <h3 className={styles.sectionTitle}>投递建议</h3>
          <p className={styles.sectionText}>{u.suggestion}</p>
        </Card>
      )}

      {/* 亮点 */}
      {u.highlight && (
        <Card className={styles.section}>
          <h3 className={styles.sectionTitle}>院校亮点</h3>
          <p className={styles.sectionText}>{u.highlight}</p>
        </Card>
      )}

      {/* 风险提示 */}
      {u.riskNote && (
        <Card className={`${styles.section} ${styles.riskCard}`}>
          <h3 className={styles.sectionTitle}>⚠ 风险提示</h3>
          <p className={styles.sectionText}>{u.riskNote}</p>
        </Card>
      )}

      {/* 标签 */}
      <Card className={styles.section}>
        <h3 className={styles.sectionTitle}>标签</h3>
        <div className={styles.tagWrap}>
          {u.tags.map((t) => (
            <Badge key={t} color="blue">{t}</Badge>
          ))}
        </div>
      </Card>

      {/* 官网 */}
      <a href={u.officialUrl} target="_blank" rel="noreferrer" className={styles.officialLink}>
        访问招生官网 →
      </a>
    </div>
  );
}

function MetaBox({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className={styles.metaBox}>
      <span className={styles.metaLabel}>{label}</span>
      <span className={styles.metaValue} style={color ? { color } : undefined}>{value}</span>
    </div>
  );
}

function AvailCell({ label, v }: { label: string; v: '✅' | '❌' | '📋' }) {
  return (
    <div className={styles.availCell}>
      <span className={styles.availIcon} style={{ color: v === '✅' ? '#34c759' : v === '❌' ? '#ff3b30' : '#ff9f0a' }}>{v}</span>
      <span className={styles.availText}>{label}</span>
    </div>
  );
}