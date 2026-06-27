import { PageHeader, Card, Badge } from '@/components/ui';
import styles from './InfoFeed.module.scss';

// 监控配置（来自参考文档第八节）
const monitorConfig = {
  keywords: ['预推免', '夏令营', '推免', '报名', '复试', '西语', '西班牙语', 'MTI', '区域国别', '招生简章'],
  sources: [
    { name: '目标院校研究生院官网', url: '', frequency: '每周1次' },
    { name: '目标院校外语学院官网', url: '', frequency: '每周2次' },
    { name: '中国研究生招生信息网', url: 'https://yz.chsi.com.cn/', frequency: '每日' },
    { name: '保研论坛', url: '', frequency: '每日' },
    { name: '小红书 #保研 #西语保研', url: '', frequency: '每日' },
  ],
  alertRules: [
    '关键词命中 → 立即提醒',
    '目标院校发布招生简章 → 高优先级',
    '报名截止前7天 → 倒计时提醒',
    '同辈收到offer → 启发式提醒（不焦虑）',
  ],
};

// 关键时间节点（示例 feed）
const feedItems = [
  {
    date: '2026-09-08',
    school: '北京大学',
    event: '预推免报名截止',
    level: '高',
    status: '待关注',
  },
  {
    date: '2026-09-15',
    school: '上海外国语大学',
    event: '高级翻译学院夏令营',
    level: '高',
    status: '待关注',
  },
  {
    date: '2027-04-15',
    school: '多所院校',
    event: '夏令营公告陆续发布',
    level: '中',
    status: '待关注',
  },
  {
    date: '2027-06-26',
    school: '上外高翻院',
    event: '夏令营面试（三营）',
    level: '高',
    status: '待关注',
  },
];

export default function InfoFeed() {
  return (
    <div className={styles.page}>
      <PageHeader
        title="招生动态"
        subtitle="监控配置 · 关键节点 · 信息源订阅"
        icon={<span className={styles.headerEmoji}>📡</span>}
      />

      {/* 监控概览 */}
      <div className={styles.overviewGrid}>
        <Card className={styles.overviewCard}>
          <div className={styles.overviewIcon}>🔑</div>
          <div className={styles.overviewNum}>{monitorConfig.keywords.length}</div>
          <div className={styles.overviewLabel}>监控关键词</div>
        </Card>
        <Card className={styles.overviewCard}>
          <div className={styles.overviewIcon}>📰</div>
          <div className={styles.overviewNum}>{monitorConfig.sources.length}</div>
          <div className={styles.overviewLabel}>信息源</div>
        </Card>
        <Card className={styles.overviewCard}>
          <div className={styles.overviewIcon}>⚡</div>
          <div className={styles.overviewNum}>{monitorConfig.alertRules.length}</div>
          <div className={styles.overviewLabel}>提醒规则</div>
        </Card>
        <Card className={styles.overviewCard}>
          <div className={styles.overviewIcon}>📅</div>
          <div className={styles.overviewNum}>{feedItems.length}</div>
          <div className={styles.overviewLabel}>关键节点</div>
        </Card>
      </div>

      {/* 关键词 */}
      <Card className={styles.section}>
        <h3 className={styles.sectionTitle}>监控关键词</h3>
        <div className={styles.keywordCloud}>
          {monitorConfig.keywords.map((k) => (
            <Badge key={k} color="blue">{k}</Badge>
          ))}
        </div>
      </Card>

      {/* 信息源 */}
      <Card className={styles.section}>
        <h3 className={styles.sectionTitle}>信息源订阅</h3>
        <div className={styles.sourceList}>
          {monitorConfig.sources.map((s, i) => (
            <div key={i} className={styles.sourceItem}>
              <div className={styles.sourceInfo}>
                <span className={styles.sourceName}>{s.name}</span>
                {s.url && (
                  <a href={s.url} target="_blank" rel="noreferrer" className={styles.sourceLink}>访问 →</a>
                )}
              </div>
              <Badge color="green">{s.frequency}</Badge>
            </div>
          ))}
        </div>
      </Card>

      {/* 提醒规则 */}
      <Card className={styles.section}>
        <h3 className={styles.sectionTitle}>提醒规则</h3>
        <div className={styles.ruleList}>
          {monitorConfig.alertRules.map((r, i) => (
            <div key={i} className={styles.ruleItem}>
              <span className={styles.ruleNum}>{i + 1}</span>
              <span className={styles.ruleText}>{r}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* 关键节点 */}
      <h3 className={styles.feedTitle}>关键时间节点</h3>
      <Card className={styles.feedCard}>
        <div className={styles.feedList}>
          {feedItems.map((f, i) => (
            <div key={i} className={styles.feedItem}>
              <div className={styles.feedDate}>{f.date}</div>
              <div className={styles.feedBody}>
                <div className={styles.feedSchool}>{f.school}</div>
                <div className={styles.feedEvent}>{f.event}</div>
              </div>
              <Badge color={f.level === '高' ? 'red' : 'yellow'}>{f.level}</Badge>
            </div>
          ))}
        </div>
      </Card>

      <Card className={styles.noteCard}>
        <p className={styles.noteText}>
          💡 <strong>提示：</strong>本页展示监控配置。建议在日历（飞书/Notion）中同步设置这些关键节点的提醒，确保不漏报、不漏面。
        </p>
      </Card>
    </div>
  );
}
