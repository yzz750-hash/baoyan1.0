import { useParams, Link } from 'react-router-dom';
import { PageHeader, Card, Badge } from '@/components/ui';
import { successCases } from '@/data/successCases';
import styles from './CaseDetail.module.scss';

function resultColor(r: string): 'green' | 'yellow' | 'red' {
  if (r === '录取') return 'green';
  if (r === '候补转正') return 'yellow';
  return 'red';
}

export default function CaseDetail() {
  const { id } = useParams();
  const caseData = successCases.find((c) => c.id === id);

  if (!caseData) {
    return (
      <div className={styles.page}>
        <PageHeader title="案例未找到" subtitle="可能链接已失效" icon={<span>❓</span>} />
        <Card className={styles.empty}>
          <Link to="/success-cases" className={styles.backLink}>← 返回案例列表</Link>
        </Card>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <PageHeader
        title={caseData.title}
        subtitle={`${caseData.applicant} · ${caseData.year} · ${caseData.path} · ${caseData.result}`}
        icon={<span className={styles.headerEmoji}>🏆</span>}
      />

      <Link to="/success-cases" className={styles.backLink}>← 返回案例列表</Link>

      {/* 录取信息卡 */}
      <Card className={styles.resultCard} glass>
        <div className={styles.resultHead}>
          <div className={styles.resultIcon}>🎯</div>
          <div className={styles.resultInfo}>
            <div className={styles.resultSchool}>{caseData.targetSchool}</div>
            <div className={styles.resultMajor}>{caseData.targetMajor}</div>
          </div>
          <div className={styles.resultBadges}>
            <Badge color={resultColor(caseData.result)} solid>{caseData.result}</Badge>
            <Badge color="blue">{caseData.path}</Badge>
          </div>
        </div>
      </Card>

      {/* 申请人背景 */}
      <Card className={styles.sectionCard}>
        <h3 className={styles.sectionTitle}>👤 申请人背景</h3>
        <div className={styles.bgGrid}>
          <div className={styles.bgItem}>
            <span className={styles.bgLabel}>本科院校</span>
            <span className={styles.bgValue}>{caseData.school}</span>
          </div>
          <div className={styles.bgItem}>
            <span className={styles.bgLabel}>本科专业</span>
            <span className={styles.bgValue}>{caseData.major}</span>
          </div>
          <div className={styles.bgItem}>
            <span className={styles.bgLabel}>院校背景</span>
            <span className={styles.bgValue}>{caseData.background}</span>
          </div>
          <div className={styles.bgItem}>
            <span className={styles.bgLabel}>GPA</span>
            <span className={styles.bgValue}>{caseData.gpa}</span>
          </div>
          <div className={styles.bgItem}>
            <span className={styles.bgLabel}>专业排名</span>
            <span className={styles.bgValue}>{caseData.rank}</span>
          </div>
        </div>
        <div className={styles.awardsBlock}>
          <span className={styles.bgLabel}>荣誉奖项：</span>
          <div className={styles.awardChips}>
            {caseData.awards.map((a) => <Badge key={a} color="yellow">{a}</Badge>)}
          </div>
        </div>
      </Card>

      {/* 经历故事 */}
      <Card className={styles.sectionCard}>
        <h3 className={styles.sectionTitle}>📖 申请经历</h3>
        <p className={styles.story}>{caseData.story}</p>
      </Card>

      {/* 成功关键 */}
      <Card className={styles.sectionCard}>
        <h3 className={styles.sectionTitle}>🔑 成功关键因素</h3>
        <ul className={styles.factorList}>
          {caseData.keyFactors.map((f, i) => (
            <li key={i} className={styles.factorItem}>
              <span className={styles.factorNum}>{i + 1}</span>
              <span className={styles.factorText}>{f}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* 经验建议 */}
      <Card className={styles.sectionCard}>
        <h3 className={styles.sectionTitle}>💡 学长/学姐建议</h3>
        <ul className={styles.tipList}>
          {caseData.tips.map((t, i) => (
            <li key={i} className={styles.tipItem}>
              <span className={styles.tipIcon}>✓</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* 标签 */}
      <Card className={styles.sectionCard}>
        <div className={styles.tagWrap}>
          {caseData.tags.map((t) => <Badge key={t} color="purple">#{t}</Badge>)}
        </div>
      </Card>
    </div>
  );
}
