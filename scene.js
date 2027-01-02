// The opening scene. Scrolling pulls the burger apart, holds each ingredient between two
// words, then stacks everything again. With reduced motion only the first screen shows.
const Hero = (() => {
  const $ = selector => document.querySelector(selector);
  const scene = $('#scene'), view = $('#scene-view'), stage = $('#hero-art');
  const photo = $('.hero-burger'), shadow = $('.stage-shadow'), bite = $('#bite');
  const canvas = $('#hero-eat'), gift = $('#gift');
  const slabs = [...document.querySelectorAll('[data-slab]')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const hand = $('.bite-hand');
  const marks = [...document.querySelectorAll('#scene-steps li')];
  const heroWord = $('.hero-title span:last-child');
  const steps = slabs.length;            // the last slab is the finished burger
  const clamp = value => Math.max(0, Math.min(1, value));

  // top/size place a layer in the assembled burger, on a 600-unit square (see burger-build.js).
  // stop is the step that features it, dy its offset there, zoom its size there.
  const layers = Object.entries({
    bottom:  {size:[412,121], top:500, stop:1, dy:.085, zoom:1, away:1},
    mustard: {size:[355,65],  top:483, stop:5, dy:.085, zoom:1.25},
    lettuce: {size:[456,82],  top:461, stop:4, dy:0,    zoom:1.5},
    beef:    {size:[432,106], top:414, stop:3, dy:0,    zoom:1.5},
    cheddar: {size:[446,116], top:372, stop:2, dy:.02,  zoom:1.5},
    ketchup: {size:[360,66],  top:351, stop:5, dy:-.085, zoom:1.25},
    top:     {size:[429,180], top:210, stop:1, dy:-.07, zoom:1},
  }).map(([key, spec], order) => {
    const [w, h] = spec.size;
    return {...spec, order, el: $(`[data-layer="${key}"]`), w: w * 1.2,
      rest: spec.top * 1.2 - 190 + h * .6 - 300};
  });

  let unit = 1, height = 1, range = 1, narrow = false;
  let intro = 1, introStart = 0;   // the drop-in only plays after "new burger"
  let step = 0, frame = 0;
  let state = 'whole', player, eatFrame, giftTimer;

  function measure() {
    height = view.clientHeight;
    range = Math.max(1, scene.offsetHeight - height);
    unit = stage.clientWidth / 600;
    narrow = view.clientWidth < 700;
    for (const layer of layers) layer.el.style.width = `${layer.w * unit}px`;
    schedule();
  }

  // The finished burger is smaller so both words of its name stay readable.
  const finale = () => narrow ? .94 : document.dir === 'rtl' ? .55 : .7;

  // Position of a layer at a whole step: assembled, waiting below, featured, or gone above.
  function pose(layer, at) {
    if (at <= 0) return {y: layer.rest * unit, zoom: 1, turn: 0};
    if (at >= steps) return {y: layer.rest * unit * finale(), zoom: finale(), turn: 0};
    if (at === layer.stop) return {y: layer.dy * height, zoom: narrow ? Math.min(layer.zoom, 1.25) : layer.zoom, turn: 0};
    const side = at < layer.stop ? 1 : layer.away || -1;
    return {y: side * height * .95, zoom: 1.1, turn: side * (layer.order % 2 ? 16 : -16)};
  }

  function render() {
    const raw = reduce.matches ? 0 : clamp((scrollY - scene.offsetTop) / range) * steps;
    const from = Math.min(steps - 1, Math.floor(raw));
    // Movement follows the scroll one to one, with a very short rest on each ingredient.
    const part = clamp((raw - from - .05) / .9);
    step = from + part;

    if (step > .03 && state !== 'whole') reset();
    slabs.forEach((slab, index) => {
      const shown = clamp(step - index);
      slab.style.transform = `translateY(${(1 - shown) * 106}%)`;
      slab.style.visibility = shown > 0 && step < index + 2.02 ? 'visible' : 'hidden';
    });

    const whole = intro < 1 ? 0 : step < 1 ? 1 - clamp(step / .05) : step > steps - 1 ? clamp((part - .97) / .03) : 0;
    photo.style.transform = step > steps - 1 ? `scale(${finale()})` : '';
    heroWord.style.opacity = 1 - clamp(step * 5);
    photo.style.opacity = state === 'whole' ? whole : 0;
    const showLayers = state === 'whole' && whole < 1;
    for (const layer of layers) {
      layer.el.style.visibility = showLayers ? 'visible' : 'hidden';
      if (!showLayers) continue;
      // On the way back the layers land one after another, bottom bun first.
      const local = from === steps - 1 ? clamp((part - layer.order * .075) / .55) : part;
      const a = pose(layer, from), b = pose(layer, from + 1);
      const mix = (x, y) => x + (y - x) * local;
      const fall = 1 - clamp((intro * 1.9 - layer.order * .15));
      const y = mix(a.y, b.y) - fall * fall * height;
      const turn = mix(a.turn, b.turn) + fall * (layer.order % 2 ? 9 : -9);
      layer.el.style.transform = `translate(-50%,-50%) translateY(${y.toFixed(1)}px) rotate(${turn.toFixed(2)}deg) scale(${mix(a.zoom, b.zoom).toFixed(3)})`;
    }
    marks.forEach((mark, index) => mark.style.setProperty('--on', clamp(1 - Math.abs(step - index) * 1.4).toFixed(2)));
    const grounded = step < 1 ? 1 - clamp(step * 3) : 0;
    shadow.style.opacity = grounded * (intro < 1 ? intro : 1);
    bite.style.opacity = hand.style.opacity = 1 - clamp(step * 5);
    bite.style.visibility = step > .2 ? 'hidden' : 'visible';
  }

  function tick(now) {
    frame = 0;
    if (intro < 1) {
      introStart ||= now;
      intro = clamp((now - introStart) / 1300);
      schedule();
    }
    render();
  }
  function schedule() { frame ||= requestAnimationFrame(tick); }

  // ---- Take a bite: whole -> eating -> gift ----
  function sync() {
    stage.dataset.bite = state;
    bite.setAttribute('aria-pressed', String(state !== 'whole'));
    bite.querySelector('[data-t]').textContent = t({whole:'bite', eating:'eating', gift:'resetBite'}[state]);
  }
  function stopEating() {
    cancelAnimationFrame(eatFrame);
    clearTimeout(giftTimer);
    canvas.hidden = true;
  }
  function reset() {
    stopEating();
    state = 'whole';
    gift.hidden = true;
    sync();
    schedule();
  }
  function reveal() {
    stopEating();
    state = 'gift';
    gift.hidden = false;
    sync();
    schedule();
    $('#announcer').textContent = t('eaten');
  }
  async function eat() {
    intro = 1;
    state = 'eating';
    sync();
    if (reduce.matches) { reveal(); return; }
    try {
      await photo.decode();
      player ||= BurgerEat.create(canvas, photo);
    } catch { reveal(); return; }
    if (state !== 'eating') return;
    player.render(0);
    canvas.hidden = false;
    schedule();
    const start = performance.now();
    const chew = now => {
      const time = Math.max(0, now - start);
      player.render(time);
      if (time < player.duration) eatFrame = requestAnimationFrame(chew);
      else giftTimer = setTimeout(reveal, 120);
    };
    eatFrame = requestAnimationFrame(chew);
  }
  bite.addEventListener('click', () => {
    if (state === 'whole') eat();
    else if (state === 'eating') reveal();
    else {
      reset();
      if (!reduce.matches) { intro = 0; introStart = 0; }
    }
  });
  $('#hero-open').addEventListener('click', event => openBuild(menu[0], event.currentTarget));

  addEventListener('scroll', schedule, {passive:true});
  reduce.addEventListener('change', () => { intro = 1; measure(); });
  new ResizeObserver(measure).observe(view);
  document.documentElement.classList.add('scene-ready');
  measure();
  return {sync};
})();
