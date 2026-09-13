/**
 * 安装方式。命令逐条对应 .github/install/INSTALL.zh-CN.md 原文，
 * 不要凭记忆改写路径或参数。
 */
export interface InstallTarget {
  id: string;
  label: string;
  meta: string;
  invoke: string;
  lines: string[];
  note: string;
}

export const INSTALL_TARGETS: InstallTarget[] = [
  {
    id: 'claude',
    label: 'Claude Code',
    meta: '插件市场',
    invoke: '/i-have-adhd',
    lines: [
      'claude plugin marketplace add ayghri/i-have-adhd',
      'claude plugin install i-have-adhd@i-have-adhd',
    ],
    note: '装好后不会自动生效，需要在会话里显式调用一次。输入「stop adhd mode」即可关闭。',
  },
  {
    id: 'codex',
    label: 'Codex',
    meta: '插件市场',
    invoke: '$i-have-adhd',
    lines: [
      'codex plugin marketplace add ayghri/i-have-adhd --ref main',
      'codex plugin add i-have-adhd@i-have-adhd',
    ],
    note: 'Codex 不会自动调用，需要显式输入 $i-have-adhd 才进入该输出风格。',
  },
  {
    id: 'cursor',
    label: 'Cursor / OpenCode',
    meta: 'agent-skills 标准',
    invoke: '/i-have-adhd',
    lines: ['npx skills add ayghri/i-have-adhd'],
    note: '默认装到当前项目；加 -g 装到全局，加 -a cursor 只装到指定环境。安装后开一个新会话。',
  },
  {
    id: 'copilot',
    label: 'GitHub Copilot',
    meta: 'VS Code 与 Copilot CLI',
    invoke: '/i-have-adhd',
    lines: ['npx skills add ayghri/i-have-adhd -a github-copilot'],
    note: 'Copilot 原生读取 Agent Skills，用的还是同一个 SKILL.md。加 -g 装到全局。',
  },
  {
    id: 'gemini',
    label: 'Gemini CLI',
    meta: '自定义命令',
    invoke: '/i-have-adhd',
    lines: [
      'mkdir -p ~/.gemini/commands',
      'curl -fsSL https://raw.githubusercontent.com/ayghri/i-have-adhd/main/skills/i-have-adhd/agents/gemini.toml -o ~/.gemini/commands/i-have-adhd.toml',
    ],
    note: '命令方式按需启用。想在所有会话里默认生效，改用扩展方式安装。',
  },
  {
    id: 'qwen',
    label: 'Qwen Code',
    meta: '扩展',
    invoke: '/i-have-adhd',
    lines: ['qwen extensions install ayghri/i-have-adhd'],
    note: '安装本身不改变输出，需要用 /i-have-adhd 调用，并遵循同样的显式启用策略。',
  },
];

export const INSTALL_MORE =
  'Zed、Hermes、Kimi Code CLI、Pi、Antigravity、AstronClaw 也支持，做法各不相同：有的走 Skills 管理器，有的复制 SKILL.md。完整命令见安装说明。';

export const INSTALL_DOC =
  'https://github.com/ayghri/i-have-adhd/blob/main/.github/install/INSTALL.zh-CN.md';
