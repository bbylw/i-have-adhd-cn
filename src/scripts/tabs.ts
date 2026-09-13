/**
 * 通用「标签页 / 索引」控制器。
 * 结构约定：[data-tabs] 容器 + [role=tab][data-tab] 按钮 + [role=tabpanel][data-tab-panel] 面板。
 * 没有 JS 时所有面板都可见，内容不会丢。
 */
const groups = document.querySelectorAll<HTMLElement>('[data-tabs]');

for (const group of groups) {
  const tabs = Array.from(group.querySelectorAll<HTMLButtonElement>('[role="tab"][data-tab]'));
  if (tabs.length === 0) continue;

  const panels = Array.from(group.querySelectorAll<HTMLElement>('[data-tab-panel]'));
  const vertical = group.getAttribute('aria-orientation') === 'vertical';

  const select = (id: string): void => {
    for (const tab of tabs) {
      const on = tab.dataset.tab === id;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
    }
    for (const panel of panels) {
      panel.hidden = panel.dataset.tabPanel !== id;
    }
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab.dataset.tab ?? ''));

    tab.addEventListener('keydown', (event) => {
      const forward = vertical ? 'ArrowDown' : 'ArrowRight';
      const backward = vertical ? 'ArrowUp' : 'ArrowLeft';
      if (event.key !== forward && event.key !== backward) return;
      event.preventDefault();
      const step = event.key === forward ? 1 : -1;
      const next = tabs[(index + step + tabs.length) % tabs.length];
      if (!next) return;
      next.focus();
      select(next.dataset.tab ?? '');
    });
  });

  select(tabs[0]?.dataset.tab ?? '');
}
