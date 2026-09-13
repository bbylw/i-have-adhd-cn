/**
 * 复制按钮：按钮写 data-copy="选择器"，可选 data-copy-text 提供纯净文本。
 * 剪贴板 API 不可用时退回手动选中，保证按钮仍然做了点事。
 */
const buttons = document.querySelectorAll<HTMLElement>('[data-copy]');

for (const button of buttons) {
  button.addEventListener('click', async () => {
    const selector = button.getAttribute('data-copy');
    const source = selector ? document.querySelector<HTMLElement>(selector) : null;
    if (!source) return;

    const text = (source.dataset.copyText ?? source.textContent ?? '').trim();
    const label = button.querySelector<HTMLElement>('[data-copy-label]');
    const original = label?.textContent ?? '';

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }

    button.classList.add('is-done');
    if (label) label.textContent = '已复制';
    window.setTimeout(() => {
      button.classList.remove('is-done');
      if (label) label.textContent = original;
    }, 1600);
  });
}
