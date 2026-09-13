export const SITE = {
  name: 'i-have-adhd',
  tagline: '对 ADHD 友好的输出。无需确诊 ADHD。',
  repo: 'https://github.com/ayghri/i-have-adhd',
  repoName: 'ayghri/i-have-adhd',
  license: 'MIT',
  description:
    'i-have-adhd 是一个面向编程助手的输出风格技能：行动优先、多步骤编号、每轮重述进度、不写开场白与结束语。支持 Claude Code、Codex、Cursor、Copilot、Gemini CLI 等运行环境。',
} as const;

export const NAV = [
  { id: 'before-after', label: '输出对比' },
  { id: 'rules', label: '10 条规则' },
  { id: 'install', label: '安装' },
  { id: 'customize', label: '自定义' },
] as const;
