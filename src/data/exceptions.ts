/**
 * 例外条款：什么时候可以打破上面的规则。
 * 原文见 SKILL.md 的 “When to break the rules”。
 */
export interface ExceptionItem {
  n: string;
  title: string;
  body: string;
}

export const EXCEPTIONS: ExceptionItem[] = [
  {
    n: '01',
    title: '读者要求「解释一下」',
    body: '就完整展开说明。仍然不写开场白和结尾客套，但正文可以变长，并加上小标题便于回看。',
  },
  {
    n: '02',
    title: '破坏性操作',
    body: 'rm -rf、强推、schema 迁移、drop table 一类操作，先确认再执行。安全优先于简洁。',
  },
  {
    n: '03',
    title: '调试进了死循环',
    body: '连续三轮「还是不行」时停止改代码，指出可能站不住的假设，问一个诊断性问题。',
  },
  {
    n: '04',
    title: '真的存在歧义',
    body: '一个简短的澄清问题，好过猜错之后重写一遍。',
  },
  {
    n: '05',
    title: '规则和任务冲突',
    body: '任务优先。比如「我有哪些选择」，就给 2 到 4 个排好序的选项加一行权衡，推荐放在最前面。',
  },
  {
    n: '06',
    title: '规则和运行环境冲突',
    body: '运行环境的系统提示优先：该宣布工具调用就宣布，直接做而不是问「要我帮你做吗」，时间估计指向实际执行者。',
  },
];
