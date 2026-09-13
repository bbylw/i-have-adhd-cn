/**
 * 「之前 / 之后」的真实对照内容，取自仓库 README 的“有什么变化”一节。
 * 字数在构建期由文本本身算出，不是编出来的数字。
 */
export const BEFORE_TEXT =
  '问得好！让我想一想。你的身份验证流程包含几个环节：中间件、令牌验证和 Cookie 处理。查看 src/auth.ts 后，verifyToken 函数（大约第 42-58 行）似乎使用了旧版 jsonwebtoken API。一种做法是升级这个包并重写该函数。完成修改后，你需要运行身份验证测试，确认没有破坏任何功能。顺便一提，你可能还想整体检查一下依赖版本。希望这能帮到你！如果你想进一步研究，请告诉我。';

export const AFTER_LEAD = '运行 npm install jsonwebtoken@latest，然后编辑 src/auth.ts:42。';

export const AFTER_STEPS = [
  '打开 src/auth.ts',
  '将 verifyToken（第 42-58 行）替换为下面的代码片段',
  '运行 npm test -- auth.spec.ts',
];

export const AFTER_NEXT = '下一步：如果有测试失败，请粘贴第一行报错。';

/** 去掉空白后的字符数，中英文都按可见字符计。 */
export function countChars(text: string): number {
  return text.replace(/\s+/g, '').length;
}

const AFTER_TEXT = [AFTER_LEAD, ...AFTER_STEPS, AFTER_NEXT].join('');

export const COMPARE_METRICS = {
  before: countChars(BEFORE_TEXT),
  after: countChars(AFTER_TEXT),
  beforeSteps: 0,
  afterSteps: AFTER_STEPS.length,
};
