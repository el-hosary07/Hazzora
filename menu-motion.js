const MenuMotion = (() => {
  const paper = '#fff9f2';
  const wine = '#470011';
  const atlases = {
    chicken:'assets/menu-chicken.webp',
    sides:'assets/menu-sides.webp',
  };
  const chicken = {
    bunBase:[16,133,378,201], lettuce:[426,136,399,178], pickles:[855,173,383,117],
    fillet:[8,537,401,180], cheese:[428,575,394,127], slaw:[845,563,399,125],
    turkey:[9,960,392,157], ranch:[431,996,386,101], bunTop:[846,916,397,215],
  };
  const sides = {
    tray:[16,93,330,209], fries:[374,87,335,236], cheeseFries:[738,87,336,218], beef:[1099,117,332,179],
    choppedChicken:[23,442,314,214], tender:[375,467,330,168], roll:[773,434,267,225], slawCup:[1126,417,278,253],
    ketchup:[61,812,244,208], dip:[416,813,252,211], cola:[815,735,177,326], chili:[1098,816,328,203],
  };
  const sprites = Object.fromEntries(
    Object.entries({chicken,sides}).flatMap(([atlas,parts]) =>
      Object.entries(parts).map(([name,box]) => [name,{atlas,box}])
    )
  );
  const images = new Map();

  function loadAtlas(name) {
    if (!images.has(name)) {
      const pending = new Promise((resolve,reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Menu animation image did not load.'));
        image.src = atlases[name];
      }).catch(error => { images.delete(name); throw error; });
      images.set(name,pending);
    }
    return images.get(name);
  }

  // Coordinates are the centre of each piece in the assembled dish.
  function part(sprite,x,y,width,angle=0) { return {sprite,x,y,width,angle}; }

  function chickenStack(id,count) {
    const top = 469 - (count-1)*48;
    const base = [
      part('bunBase',300,556,365),
      part(id === 'honey-crunch' ? 'cheese' : 'ranch',300,529,312),
      part('lettuce',300,508,400),
      part('pickles',300,482,325),
    ];
    const fillets = Array.from({length:count},(_,index) =>
      part('fillet',300+(index%2 ? 5 : -4),469-index*48,374-index*8,index%2 ? .035 : -.035)
    );
    const finish = id === 'creamy-onion'
      ? [part('turkey',300,top-38,344),part('ranch',300,top-58,326)]
      : [...(id === 'honey-crunch' ? [part('slaw',300,top-34,338)] : []),part('cheese',300,top-52,342)];
    return [...base,...fillets,...finish,part('bunTop',300,top-100,360)];
  }

  function meal(shared) {
    const tenders = shared
      ? [[212,438],[300,430],[388,437],[208,491],[300,484],[391,494]]
      : [[218,454],[301,437],[382,472]];
    const rolls = shared ? [[170,595],[234,592],[167,638],[225,641]] : [[203,614],[274,622]];
    return [
      part('tray',300,474,442),
      ...tenders.map(([x,y],index) => part('tender',x,y,shared ? 156 : 176,(index%2 ? 1 : -1)*.35)),
      part('fries',441,573,shared ? 189 : 170,-.12),
      ...rolls.map(([x,y]) => part('roll',x,y,shared ? 82 : 100)),
      part('slawCup',112,575,95),
      ...(shared ? [part('slawCup',93,643,82)] : []),
      part('dip',343,602,69),
      ...(shared ? [part('dip',391,629,64)] : []),
      part('ketchup',324,651,66),
    ];
  }

  function composition(id,count) {
    if (['nashville','honey-crunch','creamy-onion'].includes(id)) return chickenStack(id,count || 2);
    if (id === 'solo-meal' || id === 'share-meal') return meal(id === 'share-meal');
    if (id === 'hot-sandwich') {
      return [
        part('chili',295,501,352,-.19),
        part('chili',202,420,141,.3),
        part('chili',407,361,177,-.26),
      ];
    }
    if (id === 'v-cola') return [part('cola',300,431,192,-.08)];
    const base = [part('tray',300,526,416),part('fries',300,471,323)];
    if (id === 'cheese-fries') base.push(part('cheeseFries',300,454,322));
    if (id === 'smash-fries') base.push(part('beef',300,433,296));
    if (id === 'chicken-fries') base.push(part('choppedChicken',300,423,291));
    return base;
  }

  function sparkle(ctx,x,y,size,color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x,y-size);
    ctx.quadraticCurveTo(x+size*.15,y-size*.15,x+size,y);
    ctx.quadraticCurveTo(x+size*.15,y+size*.15,x,y+size);
    ctx.quadraticCurveTo(x-size*.15,y+size*.15,x-size,y);
    ctx.quadraticCurveTo(x-size*.15,y-size*.15,x,y-size);
    ctx.fill();
  }

  function heading(ctx,name,locale,ink) {
    const arabic = locale === 'ar';
    const font = size => arabic ? `${size}px Rakkas,Arial,sans-serif` : `${size}px "Rubik Mono One",monospace`;
    const size = arabic ? 84 : 59;
    const title = arabic ? name : name.toUpperCase();
    ctx.direction = arabic ? 'rtl' : 'ltr';
    ctx.textAlign = 'center';
    ctx.fillStyle = ink;
    ctx.font = font(size);
    const width = ctx.measureText(title).width;
    if (width > 510) ctx.font = font(Math.floor(size*510/width));
    ctx.fillText(title,300,119);
  }

  function drawPiece(ctx,layer,progress,landed) {
    if (progress <= 0) return;
    const {width,x,y,angle,image,box,sprite} = layer;
    const height = width * box[3]/box[2];
    const eased = 1-(1-progress)**2;
    const lift = Math.sin(Math.min(1,landed)*Math.PI)*10;
    ctx.save();
    ctx.globalAlpha = Math.min(1,progress*2.8);
    ctx.translate(x, y-280*(1-eased)-lift);
    ctx.rotate(angle + (1-eased)*.22);
    const stretch = 1 + .08*Math.sin(landed*Math.PI);
    ctx.scale(stretch,1/stretch);
    ctx.drawImage(image,...box,-width/2,-height/2,width,height);
    if (sprite === 'cola') {
      ctx.direction = 'ltr';
      ctx.fillStyle = paper;
      ctx.textAlign = 'center';
      ctx.font = '44px "Rubik Mono One",monospace';
      ctx.fillText('V',0,-5);
      ctx.font = '700 28px Rubik,sans-serif';
      ctx.fillText('COLA',0,34);
    }
    ctx.restore();
  }

  async function create(canvas,id,name,locale,count,ink=wine) {
    const pieces = composition(id,count);
    const [layers] = await Promise.all([
      Promise.all(pieces.map(async (piece,index) => {
        const {atlas,box} = sprites[piece.sprite];
        const start = 95 + index*(pieces.length > 8 ? 175 : 310);
        return {...piece,box,image:await loadAtlas(atlas),start};
      })),
      document.fonts.load(locale === 'ar' ? '84px Rakkas' : '59px "Rubik Mono One"',name),
      document.fonts.load('44px "Rubik Mono One"','V'),
      document.fonts.load('700 28px Rubik','COLA'),
    ]);
    canvas.width = 600;
    canvas.height = 750;
    const ctx = canvas.getContext('2d');
    const land = layers.at(-1).start + 430;
    const duration = land + 1450;
    const background = document.createElement('canvas');
    background.width = canvas.width;
    background.height = canvas.height;
    const back = background.getContext('2d');
    heading(back,name,locale,ink);

    function render(time) {
      ctx.clearRect(0,0,600,750);
      ctx.drawImage(background,0,0);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0,150,600,550);
      ctx.clip();
      for (const layer of layers) {
        const since = time-layer.start;
        const progress = Math.max(0,Math.min(1,since/430));
        const settled = Math.max(0,Math.min(1,(since-430)/240));
        drawPiece(ctx,layer,progress,settled);
      }
      ctx.restore();
      const pulse = (time-land)/500;
      if (pulse > 0 && pulse < 1) {
        ctx.globalAlpha = Math.sin(pulse*Math.PI);
        sparkle(ctx,520,540,11+12*pulse,ink);
        sparkle(ctx,84,300,9+9*pulse,ink);
        ctx.globalAlpha = 1;
      }
      layers.forEach(({start},index) => {
        ctx.globalAlpha = time >= start ? 1 : .35;
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.arc(300+(index-(layers.length-1)/2)*15,717,3.4,0,Math.PI*2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    }
    return {duration,render};
  }

  return {create};
})();
