(() => {
  const canvas = document.querySelector('#mascot-scene-canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const poster = document.querySelector('.mascot-scene-poster');
  const replay = document.querySelector('#mascot-scene-replay');
  const toggle = document.querySelector('#mascot-scene-toggle');
  const palette = getComputedStyle(canvas);
  const red = palette.getPropertyValue('--red').trim();
  const wine = palette.getPropertyValue('--burgundy').trim();

  const frames = [
    [[95, 12, 469, 603], [687, 12, 486, 603], [90, 644, 474, 614], [706, 644, 471, 614]],
    [[95, 11, 469, 603], [684, 10, 482, 604], [91, 646, 472, 611], [700, 646, 468, 610]],
  ];
  let sheets;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const sequence = [
    { at:0, sheet:0, frame:0, name:'ready' },
    { at:440, sheet:1, frame:0, name:'lift' },
    { at:640, sheet:1, frame:1, name:'open' },
    { at:830, sheet:0, frame:1, name:'bite' },
    { at:1290, sheet:1, frame:2, name:'lower' },
    { at:1530, sheet:0, frame:2, name:'chew' },
    { at:2240, sheet:1, frame:3, name:'wink-start' },
    { at:2480, sheet:0, frame:3, name:'wink' },
  ];
  const duration = 3700;
  let raf;
  let autoReplay = true;

  function getImage(source) {
    return new Promise((resolve,reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = source;
    });
  }

  function paintPose(pose, time) {
    const [sx,sy,sw,sh] = frames[pose.sheet][pose.frame];
    const height = 514;
    const width = sw*height/sh;
    const since = time-pose.at;
    let tilt = 0, bounce = 0, squash = 1;
    if(!reducedMotion.matches) {
      if(pose.name==='ready') {
        bounce=-5*Math.sin(time/440*Math.PI);
      } else if(pose.name==='lift'||pose.name==='open') {
        tilt=-.022;
        bounce=-4;
      } else if(pose.name==='bite') {
        tilt=-.033*Math.exp(-since/210);
        bounce=-9*Math.exp(-since/180);
      } else if(pose.name==='lower'||pose.name==='chew') {
        squash=1-.026*Math.sin(since*.030)*Math.exp(-since/900);
        bounce=3*Math.sin(since*.030)*Math.exp(-since/900);
      } else if(pose.name==='wink') {
        tilt=-.045*Math.min(since/165,1)*Math.exp(-since/500);
      }
    }
    ctx.save();
    ctx.translate(315,551+bounce);
    ctx.rotate(tilt);
    ctx.scale(1/Math.sqrt(squash),squash);
    ctx.drawImage(sheets[pose.sheet],sx,sy,sw,sh,-width/2,-height,width,height);
    ctx.restore();
  }

  function crumbs(time) {
    const progress=(time-845)/510;
    if(progress<0||progress>1||reducedMotion.matches) return;
    ctx.save();
    ctx.globalAlpha=1-progress;
    const points=[[-58,-34,5],[22,-73,4],[-24,-86,4],[55,-32,3]];
    for(const [x,y,r] of points) {
      ctx.beginPath();
      ctx.fillStyle = r === 4 ? wine : red;
      ctx.arc(236+x*progress,349+y*progress+34*progress*progress,r,0,Math.PI*2);
      ctx.fill();
    }
    ctx.restore();
  }

  function winkSpark(time) {
    const phase=(time-2480)/720;
    if(phase<0||phase>1||reducedMotion.matches) return;
    const size=12+17*Math.sin(phase*Math.PI);
    ctx.save();
    ctx.translate(440,204);
    ctx.globalAlpha=Math.sin(phase*Math.PI);
    ctx.rotate(.2);
    ctx.fillStyle = red;
    ctx.beginPath();
    ctx.moveTo(0,-size);
    ctx.quadraticCurveTo(size*.13,-size*.13,size,0);
    ctx.quadraticCurveTo(size*.13,size*.13,0,size);
    ctx.quadraticCurveTo(-size*.13,size*.13,-size,0);
    ctx.quadraticCurveTo(-size*.13,-size*.13,0,-size);
    ctx.fill();
    ctx.restore();
  }

  function render(time) {
    ctx.clearRect(0,0,630,590);
    const pose = sequence.findLast(frame => time >= frame.at) || sequence[0];
    if (canvas.dataset.pose!==pose.name) canvas.dataset.pose=pose.name;
    paintPose(pose,time);
    crumbs(time);
    winkSpark(time);
  }

  function play() {
    loop.cancel();
    cancelAnimationFrame(raf);
    render(0);
    const start = performance.now();
    const tick = now => {
      const time = Math.max(0, Math.min(duration, now - start));
      render(time);
      if (time < duration) raf = requestAnimationFrame(tick);
      else if (autoReplay) loop.queue();
    };
    raf = requestAnimationFrame(tick);
  }

  let assets;
  function loadScene() {
    assets ||= Promise.all([
      getImage('assets/mascot-bite-main.webp'),
      getImage('assets/mascot-bite-between.webp'),
    ]).then(images => {
      sheets = images;
      render(reducedMotion.matches ? duration : 0);
      canvas.hidden = false;
      poster.hidden = true;
      replay.hidden = false;
      toggle.hidden = false;
      return true;
    }).catch(() => false);
    return assets;
  }

  const art = canvas.parentElement;
  const loop = createMotionLoop(art, async () => {
    if (document.querySelector('dialog[open]')) {
      loop.queue();
      return;
    }
    if (await loadScene() && autoReplay && !reducedMotion.matches) play();
  }, {gap:5000, threshold:.4});

  replay.addEventListener('click', play);
  toggle.addEventListener('click', () => {
    autoReplay = !autoReplay;
    toggle.dataset.paused = String(!autoReplay);
    if (autoReplay) play();
    else {
      loop.cancel();
      cancelAnimationFrame(raf);
    }
  });
  reducedMotion.addEventListener('change', event => {
    if (event.matches && sheets) {
      cancelAnimationFrame(raf);
      render(duration);
      if (autoReplay) loop.queue();
    }
  });

  if ('IntersectionObserver' in window) {
    const preloadObserver = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      preloadObserver.disconnect();
      loadScene();
    }, {rootMargin:'240px 0px'});
    preloadObserver.observe(art);
  } else {
    loadScene();
  }
  loop.queue(0);
})();
