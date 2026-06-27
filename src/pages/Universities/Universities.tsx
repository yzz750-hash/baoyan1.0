import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader, Card, Badge } from '@/components/ui';
import { universities, crossMajorPaths } from '@/data/universities';
import { University, UniLevel, FriendlyLevel, Availability } from '@/types/university';
import styles from './Universities.module.scss';

const levels: (UniLevel | '全部')[] = ['全部', '冲刺', '重点', '保底', '跨保'];
const friendlyFilters: (FriendlyLevel | '全部')[] = ['全部', '友好', '一般', '较严'];
const verifyFilters = ['全部', '✅已核实', '📋待核实'] as const;

function levelColor(l: UniLevel): string {
  if (l === '冲刺') return '#ff3b30';
  if (l === '重点') return '#ff9f0a';
  if (l === '保底') return '#34c759';
  return '#5ac8fa';
}

function friendlyColor(f: FriendlyLevel): string {
  if (f === '友好') return '#34c759';
  if (f === '一般') return '#ff9f0a';
  return '#ff3b30';
}

export default function Universities() {
  const [level, setLevel] = useState<(typeof levels)[number]>('全部');
  const [friendly, setFriendly] = useState<(typeof friendlyFilters)[number]>('全部');
  const [verify, setVerify] = useState<(typeof verifyFilters)[number]>('全部');
  const [query, setQuery] = useState('');
  const [showCross, setShowCross] = useState(false);

  const filtered = useMemo(() => {
    return universities.filter((u) => {
      if (level !== '全部' && u.level !== level) return false;
      if (friendly !== '全部' && u.doubleNonFriendly !== friendly) return false;
      if (verify !== '全部' && u.verified !== verify) return false;
      if (query && !u.name.includes(query) && !u.major.includes(query) && !u.college.includes(query)) return false;
      return true;
    });
  }, [level, friendly, verify, query]);

  return (
    <div className={styles.page}>
      <PageHeader
        title="院校库"
        subtitle={`${universities.length} 所目标院校 · ${universities.filter(u => u.verified === '✅已核实').length} 已核实 · ${crossMajorPaths.length} 个跨保方向`}
        icon={<span className={styles.headerEmoji}>🏫</span>}
      />

      {/* 切换：院校 / 跨保 */}
      <div className={styles.tabs}>
        <button className={!showCross ? styles.tabActive : styles.tab} onClick={() => setShowCross(false)}>
          院校清单（{universities.length}）
        </button>
        <button className={showCross ? styles.tabActive : styles.tab} onClick={() => setShowCross(true)}>
          跨保方向（{crossMajorPaths.length}）
        </button>
      </div>

      {!showCross && (
        <>
          {/* 筛选条 */}
          <Card className={styles.filterBar}>
            <div className={styles.filterRow}>
              <span className={styles.filterLabel}>定位</span>
              <div className={styles.chips}>
                {levels.map((l) => (
                  <button key={l} className={level === l ? styles.chipActive : styles.chip} onClick={() => setLevel(l)}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.filterRow}>
              <span className={styles.filterLabel}>双非友好</span>
              <div className={styles.chips}>
                {friendlyFilters.map((f) => (
                  <button key={f} className={friendly === f ? styles.chipActive : styles.chip} onClick={() => setFriendly(f)}>
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.filterRow}>
              <span className={styles.filterLabel}>核实状态</span>
              <div className={styles.chips}>
                {verifyFilters.map((v) => (
                  <button key={v} className={verify === v ? styles.chipActive : styles.chip} onClick={() => setVerify(v)}>
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.filterRow}>
              <input
                className={styles.searchInput}
                placeholder="搜索院校名 / 专业 / 学院…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </Card>

          {/* 列表 */}
          <div className={styles.grid}>
            {filtered.map((u: University) => (
              <Link to={`/universities/${u.id}`} key={u.id} className={styles.uniLink}>
                <Card className={styles.uniCard}>
                  <div className={styles.uniHead}>
                    <div className={styles.uniNameWrap}>
                      <span className={styles.levelDot} style={{ background: levelColor(u.level) }} />
                      <h3 className={styles.uniName}>{u.name}</h3>
                    </div>
                    <Badge color={u.verified === '✅已核实' ? 'green' : 'yellow'}>{u.verified}</Badge>
                  </div>

                  <div className={styles.uniMeta}>
                    <span className={styles.uniType}>{u.type}</span>
                    <span className={styles.dot}>·</span>
                    <span>{u.province}</span>
                    <span className={styles.dot}>·</span>
                    <span style={{ color: friendlyColor(u.doubleNonFriendly), fontWeight: 600 }}>
                      双非{u.doubleNonFriendly}
                    </span>
                  </div>

                  <p className={styles.uniMajor}>{u.major}</p>

                  <div className={styles.availRow}>
                    <AvailTag label="学硕" v={u.spanishMaster} />
                    <AvailTag label="MTI" v={u.mti} />
                    <AvailTag label="国别" v={u.areaStudies} />
                    <AvailTag label="夏令营" v={u.hasSummerCamp} />
                  </div>

                  <div className={styles.uniFooter}>
                    {u.prePushTime && (
                      <div className={styles.footItem}>
                        <span className={styles.footLabel}>报名时间</span>
                        <span className={styles.footVal}>{u.prePushTime}</span>
                      </div>
                    )}
                    <div className={styles.recommend}>
                      <span className={styles.recommendLabel}>推荐指数</span>
                      <span className={styles.stars}>{'★'.repeat(u.recommendScore)}<span className={styles.starsOff}>{'★'.repeat(5 - u.recommendScore)}</span></span>
                    </div>
                  </div>

                  {u.riskNote && (
                    <div className={styles.riskNote}>
                      <span className={styles.riskIcon}>⚠</span>
                      <span>{u.riskNote}</span>
                    </div>
                  )}
                </Card>
              </Link>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className={styles.empty}>未找到符合条件的院校，请调整筛选条件</div>
          )}
        </>
      )}

      {showCross && (
        <div className={styles.crossGrid}>
          {crossMajorPaths.map((c) => (
            <Card key={c.id} className={styles.crossCard}>
              <div className={styles.crossHead}>
                <span className={styles.crossIcon}>{c.icon}</span>
                <h3 className={styles.crossName}>{c.name}</h3>
              </div>
              <p className={styles.crossDesc}>{c.description}</p>
              <div className={styles.crossField}>
                <span className={styles.crossLabel}>你的优势</span>
                <span className={styles.crossVal}>{c.advantage}</span>
              </div>
              <div className={styles.crossField}>
                <span className={styles.crossLabel}>需补充</span>
                <span className={styles.crossVal}>{c.needSupply}</span>
              </div>
              <div className={styles.schoolChips}>
                {c.schools.map((s) => (
                  <Badge key={s} color="blue">{s}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function AvailTag({ label, v }: { label: string; v: Availability }) {
  return (
    <div className={styles.availTag}>
      <span className={styles.availLabel}>{label}</span>
      <span style={{ color: v === '✅' ? '#34c759' : v === '❌' ? '#ff3b30' : '#ff9f0a', fontWeight: 700 }}>{v}</span>
    </div>
  );
}
