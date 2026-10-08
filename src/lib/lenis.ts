export function getLenis() {
  return typeof window !== 'undefined' ? window.__lenis : undefined;
}

export function scrollToTarget(target: string | HTMLElement, offset = -80) {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target, { offset });
    return;
  }
  if (typeof target === 'string') {
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function stopLenis() {
  getLenis()?.stop();
}

export function startLenis() {
  getLenis()?.start();
}
