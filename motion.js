// The marquee strip and the highlighted menu tab. Optional polish: the page works without it.
const Motion = (() => {
  const track = document.querySelector('#marquee-track');
  function marquee(text, mark) {
    const half = () => {
      const group = document.createElement('div');
      group.className = 'marquee-group';
      for (let i = 0; i < 4; i++) {
        const line = document.createElement('span');
        line.textContent = text;
        const icon = document.createElement('img');
        icon.src = mark;
        icon.alt = '';
        icon.width = 64;
        icon.height = 66;
        group.append(line, icon);
      }
      return group;
    };
    track.replaceChildren(half(), half());
  }
  new IntersectionObserver(([entry]) => track.classList.toggle('is-paused', !entry.isIntersecting)).observe(track);

  // Marks the tab of the menu section crossing the middle of the screen.
  let spy;
  function watch(nav) {
    spy?.disconnect();
    spy = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        const link = nav.querySelector(`[href="#${target.id}"]`);
        if (!link) continue;
        if (isIntersecting) {
          link.setAttribute('aria-current', 'true');
          nav.scrollTo({left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2, behavior: 'smooth'});
        } else link.removeAttribute('aria-current');
      }
    }, {rootMargin: '-50% 0px -50% 0px'});
    for (const link of nav.querySelectorAll('a')) spy.observe(document.querySelector(link.hash));
  }
  return {marquee, spy: watch};
})();
