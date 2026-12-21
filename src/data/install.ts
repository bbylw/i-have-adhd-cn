/**
 * 安装方式。命令逐条对应上游 INSTALL.md（v0.5.0+）原文，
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
    id: 'copilot',
    label: 'GitHub Copilot',
    meta: 'Agent Plugins 1.0',
    invoke: '/i-have-adhd',
    lines: ['copilot plugin install ayghri/i-have-adhd'],
    note: 'VS Code 聊天中也可运行 /plugin install https://github.com/ayghri/i-have-adhd；如需启用/禁用开关，改为走插件市场方式安装。',
  },
  {
    id: 'opencode',
    label: 'OpenCode',
    meta: 'V2 插件包',
    invoke: '/i-have-adhd',
    lines: ['opencode plugin add github:ayghri/i-have-adhd'],
    note: 'OpenCode V2 可直接安装插件包并自动追踪更新（opencode plugin check / update）；V1（1.18.29+）请使用 git clone 加载方式，详见完整安装说明。',
  },
  {
    id: 'cursor',
    label: 'Cursor / 通用',
    meta: 'agent-skills 标准',
    invoke: '/i-have-adhd',
    lines: ['npx skills add ayghri/i-have-adhd'],
    note: '默认装到当前项目；加 -g 装到全局，加 -a cursor -y 只装到指定环境。安装后开一个新会话。',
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
    note: '命令方式按需启用。想在所有会话里默认生效，改用 gemini extensions install https://github.com/ayghri/i-have-adhd。',
  },
  {
    id: 'qwen',
    label: 'Qwen Code',
    meta: '扩展',
    invoke: '/i-have-adhd',
    lines: ['qwen extensions install ayghri/i-have-adhd'],
    note: '安装本身不改变输出，需要用 /i-have-adhd 调用，并遵循同样的显式启用策略。',
  },
  {
    id: 'grok',
    label: 'Grok',
    meta: '插件',
    invoke: '/i-have-adhd',
    lines: ['grok plugin install ayghri/i-have-adhd --trust', 'grok plugin enable i-have-adhd'],
    note: '直接从 GitHub 安装并启用（--trust 不可省略）；安装后开新会话输入 /i-have-adhd 启用。',
  },
];

export const INSTALL_MORE =
  'Claude 网页版、Kiro CLI、Zed、Hermes、Kimi Code CLI（v2.3+）、Pi、Oh My Pi、Antigravity、AstronClaw 也均已支持。完整命令与始终启用配置见安装说明。';

export const INSTALL_DOC =
  'https://github.com/ayghri/i-have-adhd/blob/main/INSTALL.md';
