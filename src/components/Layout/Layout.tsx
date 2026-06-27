import { NavLink, Outlet, useLocation } from 'react-router-dom';
import styles from './Layout.module.scss';

const navItems = [
  { path: '/', label: '概览', icon: 'home', desc: '首页仪表盘' },
  { path: '/universities', label: '院校库', icon: 'school', desc: '38所院校' },
  { path: '/timeline', label: '时间线', icon: 'timeline', desc: '全程规划' },
  { path: '/assessment', label: '定位评估', icon: 'assessment', desc: 'SWOT分析' },
  { path: '/program-compare', label: '专业对比', icon: 'compare', desc: '7方向对比' },
  { path: '/major-guide', label: '专业指导', icon: 'guide', desc: '申请指南' },
  { path: '/documents', label: '文书生成', icon: 'doc', desc: '6版模板' },
  { path: '/interview', label: '面试题库', icon: 'interview', desc: '78道题' },
  { path: '/success-cases', label: '成功案例', icon: 'trophy', desc: '6个真实案例' },
  { path: '/info-feed', label: '招生动态', icon: 'feed', desc: '监控订阅' },
];

const iconPaths: Record<string, string> = {
  home: 'M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3v-6h6v6h3a1 1 0 001-1V10',
  school: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 18l9 5 9-5',
  timeline: 'M4 6h16M4 12h16M4 18h16M8 6v0M8 12v0M8 18v0',
  assessment: 'M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11',
  compare: 'M16 3l4 4-4 4M21 7H8M8 21l-4-4 4-4M3 17h13',
  guide: 'M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5M12 7l3 3-3 3-3-3 3-3z',
  doc: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM14 2v6h6M9 13h6M9 17h6',
  interview: 'M17 8h2a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8a2 2 0 012-2h2M9 12l3 3 3-3M12 3v12',
  trophy: 'M6 4h12v6a6 6 0 01-12 0V4zM6 6H3v2a3 3 0 003 3M18 6h3v2a3 3 0 01-3 3M9 17h6M10 21h4',
  feed: 'M4 4v16M4 4h12a4 4 0 014 4v8a4 4 0 01-4 4H4M4 12h12',
};

function Icon({ name }: { name: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={iconPaths[name]} />
    </svg>
  );
}

export default function Layout() {
  const location = useLocation();

  return (
    <div className={styles.app}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5z" fill="url(#g)" />
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="url(#g)" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="24" y2="24">
                  <stop offset="0" stopColor="#0a84ff" />
                  <stop offset="1" stopColor="#5ac8fa" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className={styles.brandText}>
            <span className={styles.brandTitle}>保研助手</span>
            <span className={styles.brandSub}>西语全程规划</span>
          </div>
        </div>

        <nav className={styles.nav}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                isActive ? `${styles.navItem} ${styles.active}` : styles.navItem
              }
            >
              <Icon name={item.icon} />
              <div className={styles.navText}>
                <span className={styles.navLabel}>{item.label}</span>
                <span className={styles.navDesc}>{item.desc}</span>
              </div>
            </NavLink>
          ))}
        </nav>

        <div className={styles.footer}>
          <div className={styles.userCard}>
            <div className={styles.avatar}>西</div>
            <div>
              <div className={styles.userName}>西班牙语 · 大二</div>
              <div className={styles.userMeta}>专业第1 · GPA 4.2</div>
            </div>
          </div>
        </div>
      </aside>

      <main className={styles.content} key={location.pathname}>
        <Outlet />
      </main>
    </div>
  );
}
