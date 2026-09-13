/**
 * 技能的设计依据：ADHD 读者的五条阅读事实。
 * 原文见 SKILL.md 的 “What ADHD changes about reading”。
 */
export interface Fact {
  n: string;
  title: string;
  body: string;
}

export const FACTS: Fact[] = [
  {
    n: '01',
    title: '工作记忆很窄',
    body: '没出现在屏幕上的东西就会被忘掉。不要让读者「记住前面的 X」。',
  },
  {
    n: '02',
    title: '知道答案不等于做完',
    body: '从「懂了」到「做完了」之间的那点摩擦，正是事情死掉的地方。',
  },
  {
    n: '03',
    title: '启动是最难的一步',
    body: '第一个动作必须显而易见、足够小，而且现在就能做。',
  },
  {
    n: '04',
    title: '时间估计是失真的',
    body: '「一点工作」和「几个小时」感受一样。模糊的估计等于没有估计。',
  },
  {
    n: '05',
    title: '进展需要看得见',
    body: '被埋起来的成果不会被登记。让完成的部分明确可见。',
  },
];
