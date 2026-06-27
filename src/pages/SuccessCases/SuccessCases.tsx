import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader, Card, Badge } from '@/components/ui';
import { successCases } from '@/data/successCases';
import styles from './SuccessCases.module.scss';

const pathFilters = ['全部', '夏令营', '预推免', '九推'] as const;
const resultFilters = ['全部', '录取', '候补转正'] as const;
const bgFilters = ['全部', '双非', '211', '985'] as const;

function bgColor(b: string) {
  if (b === '985') return '#ff3b30';
  if (b === '211') return '#ff9f0a';
  return '#34c759';
}

function resultColor(r: string) {
  if (r === '录取') return 'green';
  if (r === '候补转正') return 'yellow';
  return 'red';
}

export default function SuccessCases() {
  const [path, setPath] = useState<(typeof pathFilters)[number]>('全部');
  const [result, setResult] = useState<(typeof resultFilters)[number]>('全部');
  const [bg, setBg] = useState<(typeof bgFilters)[number]>('全部');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return successCases.filter((c) => {
      if (path !== '全部' && c.path !== path) return false;
      if (result !== '全部' && c.result !== result) return false;
      if (bg !== '全部' && c.background !== bg) return false;
      if (query && !c.title.includes(query) && !c.targetSchool.includes(query) && !c.targetMajor.includes(query)) return false;
      return true;
    });
  }, [path, result, bg, query]);

  return (
    <div className={styles.page}>
      <PageHeader
        title="成功案例"
        subtitle={`${successCases.length} 个真实案例 · 覆盖双非/211/985 · 含跨保`}
        icon={<span className={styles.headerEmoji}>🏆</span>}
      />

      {/* 过滤器 */}
      <Card className={styles.filterCard}>
        <div className={styles.filterRow}>
          <span className={styles.filterLabel}>途径：</span>
          {pathFilters.map((p) => (
            <button key={p} className={path === p ? styles.chipActive : styles.chip} onClick={() => setPath(p)}>{p}</button>
          ))}
        </div>
        <div className={styles.filterRow}>
          <span className={styles.filterLabel}>结果：</span>
          {resultFilters.map((r) => (
            <button key={r} className={result === r ? styles.chipActive : styles.chip} onClick={() => setResult(r)}>{r}</button>
          ))}
        </div>
        <div className={styles.filterRow}>
          <span className={styles.filterLabel}>背景：</span>
          {bgFilters.map((b) => (
            <button key={b} className={bg === b ? styles.chipActive : styles.chip} onClick={() => setBg(b)}>{b}</button>
          ))}
        </div>
        <input
          className={styles.search}
          placeholder="搜索院校/专业/标题..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </Card>

      {/* 案例卡片网格 */}
      <div className={styles.grid}>
        {filtered.map((c) => (
          <Link key={c.id} to={`/success-cases/${c.id}`} className={styles.caseLink}>
            <Card className={styles.caseCard} glass>
              <div className={styles.caseHead}>
                <span className={styles.caseYear}>{c.year}</span>
                <Badge color={resultColor(c.result)} solid>{c.result}</Badge>
              </div>
              <h3 className={styles.caseTitle}>{c.title}</h3>
              <div className={styles.caseMeta}>
                <span className={styles.caseApplicant}>{c.applicant}</span>
                <Badge color="gray">{c.path}</Badge>
                <span className={styles.caseBg} style={{ color: bgColor(c.background) }}>{c.background}</span>
              </div>
              <div className={styles.caseTarget}>
                <span className={styles.targetIcon}>🎯</span>
                <span className={styles.targetText}>{c.targetSchool} · {c.targetMajor}</span>
              </div>
              <div className={styles.caseInfo}>
                <div><span className={styles.infoLabel}>本科：</span>{c.school} · {c.major}</div>
                <div><span className={styles.infoLabel}>GPA：</span>{c.gpa} · {c.rank}</div>
              </div>
              <div className={styles.caseTags}>
                {c.tags.slice(0, 3).map((t) => <span key={t} className={styles.tag}>#{t}</span>)}
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className={styles.empty}>
          <div className={styles.emptyIcon}>🔍</div>
          <p>未找到匹配案例，试试调整筛选条件</p>
        </Card>
      )}
    </div>
  );
}
