function createMotionLoop(target, play, {gap, threshold = .25}) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let inView = !('IntersectionObserver' in window);
  let timer;
  let pending = false;
  let delay = gap;

  function update() {
    clearTimeout(timer);
    if (!pending || !inView || document.hidden || motion.matches) return;
    timer = setTimeout(() => {
      pending = false;
      play();
    }, delay);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= threshold;
      update();
    }, {threshold}).observe(target);
  }
  document.addEventListener('visibilitychange', update);
  motion.addEventListener('change', update);

  return {
    queue(wait = gap) {
      pending = true;
      delay = wait;
      update();
    },
    cancel() {
      pending = false;
      clearTimeout(timer);
    },
  };
}
