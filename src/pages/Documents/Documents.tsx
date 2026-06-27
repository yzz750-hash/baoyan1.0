import { useState } from 'react';
import { PageHeader, Card, Badge } from '@/components/ui';
import { documentTemplates } from '@/data/documents';
import { useStore } from '@/store/useStore';
import { DocumentType } from '@/types/document';
import styles from './Documents.module.scss';

const typeColors: Record<DocumentType, string> = {
  西语学硕: '#ff3b30',
  翻译硕士MTI: '#0a84ff',
  区域国别: '#34c759',
  新闻传播: '#bf5af2',
  外语教育: '#ff9f0a',
  国际商务: '#5ac8fa',
};

export default function Documents() {
  const [activeId, setActiveId] = useState(documentTemplates[0].id);
  const docDrafts = useStore((s) => s.docDrafts);
  const setDocDraft = useStore((s) => s.setDocDraft);

  const active = documentTemplates.find((d) => d.id === activeId)!;
  const draft = docDrafts[activeId] || '';

  // 拼接模板正文（用于复制/导出）
  const buildFullText = () => {
    let text = `${active.title}\n${active.subtitle}\n核心叙事线：${active.narrativeLine}\n字数：${active.wordLimit}\n\n`;
    active.sections.forEach((s) => {
      text += `【${s.heading}】\n${s.content}\n\n`;
    });
    text += `\n写作提示：\n${active.tips.map((t) => `- ${t}`).join('\n')}`;
    return text;
  };

  const copyTemplate = () => {
    navigator.clipboard.writeText(buildFullText());
    alert('模板已复制到剪贴板，可在 Word/Markdown 中粘贴编辑');
  };

  const copyDraft = () => {
    if (draft) navigator.clipboard.writeText(draft);
  };

  return (
    <div className={styles.page}>
      <PageHeader
        title="文书生成"
        subtitle={'6 版个人陈述模板 · 已基于"学术研究者"人设重构 · 草稿自动保存'}
        icon={<span className={styles.headerEmoji}>📝</span>}
      />

      {/* 模板选择器 */}
      <div className={styles.templateTabs}>
        {documentTemplates.map((d) => (
          <button
            key={d.id}
            className={d.id === activeId ? styles.tmplActive : styles.tmplTab}
            onClick={() => setActiveId(d.id)}
            style={d.id === activeId ? { borderColor: typeColors[d.type], color: typeColors[d.type] } : undefined}
          >
            <span className={styles.tmplIcon}>{d.type[0]}</span>
            <span className={styles.tmplLabel}>{d.type}</span>
            {docDrafts[d.id] && <span className={styles.draftDot} />}
          </button>
        ))}
      </div>

      <div className={styles.mainGrid}>
        {/* 左侧：模板内容 */}
        <div className={styles.templateCol}>
          <Card className={styles.templateCard} style={{ borderTopColor: typeColors[active.type] }}>
            <div className={styles.tmplHead}>
              <Badge color="blue">{active.type}</Badge>
              <Badge color="gray">{active.wordLimit}</Badge>
            </div>
            <h2 className={styles.tmplTitle}>{active.title}</h2>
            <p className={styles.tmplSub}>{active.subtitle}</p>

            <div className={styles.narrativeLine}>
              <span className={styles.narrativeLabel}>核心叙事线</span>
              <p className={styles.narrativeText}>{active.narrativeLine}</p>
            </div>

            <div className={styles.sections}>
              {active.sections.map((s, i) => (
                <div key={i} className={styles.section}>
                  <h4 className={styles.sectionHeading}>{s.heading}</h4>
                  <p className={styles.sectionContent}>{s.content}</p>
                </div>
              ))}
            </div>

            <div className={styles.tipsBox}>
              <h4 className={styles.tipsTitle}>✍ 写作提示</h4>
              <ul className={styles.tipsList}>
                {active.tips.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>

            <button className={styles.copyBtn} onClick={copyTemplate}>
              📋 复制完整模板
            </button>
          </Card>
        </div>

        {/* 右侧：草稿编辑 */}
        <div className={styles.draftCol}>
          <Card className={styles.draftCard}>
            <div className={styles.draftHead}>
              <h3 className={styles.draftTitle}>我的草稿</h3>
              <span className={styles.draftCount}>{draft.length} 字</span>
            </div>
            <textarea
              className={styles.draftArea}
              placeholder={`在此基于「${active.type}」模板撰写你的个人陈述草稿……\n\n建议：\n1. 先填入你的真实信息（学校、GPA、论文标题等）\n2. 替换【】中的占位内容\n3. 草稿会自动保存到本地，刷新不丢失`}
              value={draft}
              onChange={(e) => setDocDraft(activeId, e.target.value)}
            />
            <div className={styles.draftActions}>
              <button className={styles.actionBtn} onClick={copyDraft} disabled={!draft}>
                复制草稿
              </button>
              <button className={styles.actionBtnDanger} onClick={() => setDocDraft(activeId, '')} disabled={!draft}>
                清空
              </button>
            </div>
            <p className={styles.draftHint}>
              💾 草稿自动保存到浏览器本地存储，切换模板或刷新页面不会丢失。
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
