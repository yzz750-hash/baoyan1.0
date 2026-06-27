import { useParams, Link, useNavigate } from 'react-router-dom';
import { PageHeader, Card, Badge } from '@/components/ui';
import { useStore } from '@/store/useStore';
import { timelinePhases } from '@/data/todos';
import { TodoCategory } from '@/types/todo';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import styles from './TodoDetail.module.scss';

const categoryColors: Record<TodoCategory, string> = {
  学业: '#0a84ff',
  语言: '#5ac8fa',
  文书: '#bf5af2',
  材料: '#ff9f0a',
  投递: '#34c759',
  面试: '#ff3b30',
  关键节点: '#ff3b30',
  人脉: '#8e8e93',
};

// 为部分待办提供默认的拆解步骤与资源（基于 category 推断）
function getStepsForTodo(title: string, category: TodoCategory): string[] {
  if (title.includes('论文')) return ['确定选题方向', '查阅近5年文献20篇', '撰写开题报告', '完成初稿', '投稿目标期刊', '根据审稿意见修改'];
  if (title.includes('DELE')) return ['词汇冲刺', '听力专项训练', '阅读理解训练', '写作模板准备', '口语模拟5次', '正式考试'];
  if (title.includes('文书') || title.includes('个人陈述')) return ['梳理学术主线', '列出3个核心经历', '撰写初稿', '找导师审阅', '根据院校微调', '定稿'];
  if (title.includes('推荐信')) return ['确定2位推荐人', '准备推荐人素材包', '发送邀请邮件', '跟进撰写进度', '确认盖章'];
  if (title.includes('夏令营') || title.includes('投递')) return ['整理目标院校清单', '核对每校材料要求', '准备电子版材料', '系统报名', '确认提交'];
  if (category === '语言') return ['制定学习计划', '每日打卡', '模拟测试', '查漏补缺', '正式考试'];
  return ['明确目标', '制定计划', '执行落实', '检查反馈'];
}

export default function TodoDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const todos = useStore((s) => s.todos);
  const toggleTodo = useStore((s) => s.toggleTodo);

  const todo = todos.find((t) => t.id === id);
  const [notes, setNotes] = useLocalStorage<string>(`todo-notes-${id}`, '');
  const [checkedSteps, setCheckedSteps] = useLocalStorage<Record<number, boolean>>(`todo-steps-${id}`, {});

  if (!todo) {
    return (
      <div className={styles.page}>
        <PageHeader title="待办未找到" subtitle="可能链接已失效" icon={<span>❓</span>} />
        <Card className={styles.empty}>
          <Link to="/timeline" className={styles.backLink}>← 返回时间线</Link>
        </Card>
      </div>
    );
  }

  const phase = timelinePhases.find((p) => p.id === todo.phase);
  const steps = getStepsForTodo(todo.title, todo.category);
  const stepDone = Object.values(checkedSteps).filter(Boolean).length;
  const stepProgress = steps.length ? Math.round((stepDone / steps.length) * 100) : 0;

  const toggleStep = (i: number) => {
    setCheckedSteps({ ...checkedSteps, [i]: !checkedSteps[i] });
  };

  return (
    <div className={styles.page}>
      <Link to="/timeline" className={styles.backLink}>← 返回时间线</Link>

      <PageHeader
        title={todo.title}
        subtitle={todo.description || '点击下方勾选完成此项任务'}
        icon={<span className={styles.headerEmoji}>✅</span>}
      />

      {/* 任务概览卡 */}
      <Card className={styles.overviewCard}>
        <div className={styles.overviewHead}>
          <button
            className={todo.completed ? styles.checkBtnDone : styles.checkBtn}
            onClick={() => toggleTodo(todo.id)}
          >
            {todo.completed && '✓'}
          </button>
          <div className={styles.overviewInfo}>
            <span className={todo.completed ? styles.titleDone : styles.title}>{todo.title}</span>
            {todo.description && <p className={styles.desc}>{todo.description}</p>}
          </div>
        </div>
        <div className={styles.metaRow}>
          <Badge color="blue" solid>{phase?.name || '未分类阶段'}</Badge>
          <span className={styles.metaChip} style={{ background: `${categoryColors[todo.category]}1a`, color: categoryColors[todo.category] }}>
            {todo.category}
          </span>
          <span className={styles.metaChip} style={{ background: todo.priority === '高' ? '#ff3b301a' : '#ff9f0a1a', color: todo.priority === '高' ? '#ff3b30' : '#ff9f0a' }}>
            优先级：{todo.priority}
          </span>
          {todo.isUrgent && <Badge color="red" solid>紧急</Badge>}
          {todo.deadline && <span className={styles.deadline}>⏰ {todo.deadline}</span>}
        </div>
      </Card>

      {/* 拆解步骤 */}
      <Card className={styles.sectionCard}>
        <div className={styles.sectionHead}>
          <h3 className={styles.sectionTitle}>📋 任务拆解</h3>
          <span className={styles.progressText}>{stepProgress}% ({stepDone}/{steps.length})</span>
        </div>
        <div className={styles.stepProgress}>
          <div className={styles.stepProgressFill} style={{ width: `${stepProgress}%`, background: categoryColors[todo.category] }} />
        </div>
        <ul className={styles.stepList}>
          {steps.map((s, i) => (
            <li key={i} className={styles.stepItem}>
              <button
                className={checkedSteps[i] ? styles.stepCheckDone : styles.stepCheck}
                onClick={() => toggleStep(i)}
              >
                {checkedSteps[i] && '✓'}
              </button>
              <span className={checkedSteps[i] ? styles.stepTextDone : styles.stepText}>{s}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* 个人笔记 */}
      <Card className={styles.sectionCard}>
        <h3 className={styles.sectionTitle}>📝 个人笔记（自动保存）</h3>
        <textarea
          className={styles.notesArea}
          placeholder="记录你的思考、进度、遇到的问题..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={6}
        />
        <p className={styles.saveHint}>✓ 已自动保存到本地</p>
      </Card>

      {/* 操作 */}
      <div className={styles.actions}>
        <button
          className={todo.completed ? styles.actionBtnSecondary : styles.actionBtnPrimary}
          onClick={() => toggleTodo(todo.id)}
        >
          {todo.completed ? '↺ 标记为未完成' : '✓ 标记为已完成'}
        </button>
        <button className={styles.actionBtnGhost} onClick={() => navigate('/timeline')}>返回时间线</button>
      </div>
    </div>
  );
}
