/**
 * 入场揭示：IntersectionObserver 驱动，不监听 scroll。
 * 只做一次，进入视口后即取消观察；尊重 prefers-reduced-motion。
 *
 * 先把 revealReady 标记打上，Base 里的兜底计时器据此决定是否撤掉
 * html.js。这样即使本模块加载失败，内容也只是没有动画，而不会一直被隐藏。
 */
const root = document.documentElement;
root.dataset.revealReady = '1';

const targets = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduce || !('IntersectionObserver' in window)) {
  for (const el of targets) el.classList.add('is-in');
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.12 },
  );

  for (const el of targets) observer.observe(el);
}
