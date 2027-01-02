const BurgerBuild = (() => {
  const canvasWidth = 600;
  const canvasHeight = 750;
  const wine = '#470011';
  const images = new Map();

  const atlases = {
    classic: 'assets/classic-layers.webp',
    toppings: 'assets/burger-toppings.webp',
    bacon: 'assets/smoked-bacon.webp',
    bbq: 'assets/bbq-sauce.webp',
  };
  const photos = {
    classic: {url:'assets/classic-burger.webp', box:[30,110,842,723]},
    mush: {url:'assets/mush-melt.webp', box:[9,8,881,886]},
    smokey: {url:'assets/smokey-boss.webp', box:[6,52,890,806]},
  };

  const pieces = {
    bottom: { atlas:'classic', box:[278,1037,697,215], size:[412,121], top:500, en:'BRIOCHE', ar:'بريوش' },
    mustard: { atlas:'classic', box:[326,895,593,147], size:[355,65], top:483, en:'MUSTARD', ar:'مستردة' },
    lettuce: { atlas:'classic', box:[236,762,772,136], size:[456,82], top:461, en:'LETTUCE', ar:'خس' },
    beef: { atlas:'classic', box:[270,586,697,187], size:[432,106], top:414, en:'BEEF PATTY', ar:'قطعة لحم',
      outline:[[270,587],[410,587],[520,591],[565,607],[590,622],[614,622],[648,597],[697,589],[968,587],[968,750],[856,754],[731,762],[525,768],[376,753],[270,753]] },
    cheddar: { atlas:'classic', box:[267,426,715,196], size:[446,116], top:372, en:'CHEDDAR', ar:'شريحة شيدر',
      outline:[[267,426],[981,426],[981,554],[914,551],[868,550],[805,568],[725,571],[671,565],[632,577],[611,618],[599,622],[577,607],[553,581],[512,563],[448,563],[396,563],[345,553],[267,567]] },
    ketchup: { atlas:'classic', box:[329,278,584,151], size:[360,66], top:351, en:'KETCHUP', ar:'كاتشب' },
    top: { atlas:'classic', box:[290,0,654,279], size:[429,180], top:210, en:'BRIOCHE', ar:'بريوش' },
    house: { atlas:'toppings', box:[23,135,456,271], size:[348,64], top:486, en:'HAZZORA SAUCE', ar:'صوص حزورة' },
    onion: { atlas:'toppings', box:[509,137,472,260], size:[388,66], top:342, en:'CARAMELIZED ONIONS', ar:'بصل مكرمل' },
    mushrooms: { atlas:'toppings', box:[17,598,474,310], size:[405,76], top:365, en:'MUSHROOMS', ar:'مشروم' },
    mushroomSauce: { atlas:'toppings', box:[520,608,459,300], size:[365,52], top:329, en:'MUSHROOM SAUCE', ar:'صوص مشروم' },
    bacon: { atlas:'bacon', box:[5,28,780,291], size:[453,72], top:363, en:'SMOKED BACON', ar:'بيكون مدخّن' },
    bbq: { atlas:'bbq', box:[16,44,759,317], size:[363,59], top:323, en:'BBQ SAUCE', ar:'صوص باربكيو' },
  };

  const recipes = {
    classic: ['bottom','mustard','lettuce','beef','cheddar','ketchup','top'],
    mush: ['bottom','house','lettuce','beef','cheddar','mushrooms','onion','mushroomSauce','top'],
    smokey: ['bottom','house','lettuce','beef','cheddar','bacon','onion','bbq','top'],
  };

  function loadImage(url) {
    if (!images.has(url)) {
      const promise = new Promise((resolve,reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => { images.delete(url); reject(new Error('Burger image did not load.')); };
        image.src = url;
      });
      images.set(url,promise);
    }
    return images.get(url);
  }

  function surface(width,height) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return canvas;
  }

  function isolate(image,piece) {
    const [x,y,w,h] = piece.box;
    const layer = surface(w,h);
    const ctx = layer.getContext('2d');
    if (piece.outline) {
      ctx.beginPath();
      for (const [vx,vy] of piece.outline) ctx.lineTo(vx-x,vy-y);
      ctx.closePath();
      ctx.clip();
    }
    ctx.drawImage(image,-x,-y);
    return layer;
  }

  const clamp = value => Math.max(0,Math.min(1,value));
  function smooth(value) {
    const u=clamp(value);
    return u*u*(3-2*u);
  }

  // Names the layer that is landing, sized to fit the poster.
  function caption(draw,text,color,locale) {
    const arabic=locale==='ar';
    let size=arabic?104:96;
    const font=()=>arabic?`${size}px Panorama,Arial,sans-serif`:`${size}px Anton,Impact,sans-serif`;
    if (!arabic) text=text.toUpperCase();
    draw.textAlign='center';
    draw.fillStyle=color;
    if ('letterSpacing' in draw) draw.letterSpacing='0px';
    draw.font=font();
    const width=draw.measureText(text).width;
    if (width>500) { size=Math.floor(size*500/width); draw.font=font(); }
    draw.fillText(text,300,132);
  }

  function drop(draw,layer,t,opacity,index) {
    if(t<layer.start||opacity<=0) return;
    const progress=clamp((t-layer.start)/(layer.end-layer.start));
    const from=layer.top+layer.height+28;
    const since=t-layer.end;
    const bounce=since>0&&since<220?Math.sin(since*.022)*Math.exp(-since*.015)*12:0;
    const flatten=1-.07*Math.exp(-Math.abs(since)*.019);
    const sway=index%2?1:-1;
    draw.save();
    draw.globalAlpha=opacity;
    draw.translate(300+sway*22*(1-progress),layer.top+layer.height-(1-Math.pow(progress,1.22))*from-bounce);
    draw.rotate(sway*.085*(1-progress));
    draw.scale(1/Math.sqrt(flatten),flatten);
    draw.drawImage(layer.part,-layer.width/2,-layer.height,layer.width,layer.height);
    draw.restore();
  }

  function impact(draw,t,land,color) {
    const m=(t-land)/315;
    if(m<0||m>1) return;
    draw.save();
    draw.globalAlpha=(1-m)*.9;
    draw.strokeStyle=color;
    draw.lineWidth=3;
    draw.lineCap='round';
    for (const side of [-1,1]) for (const dy of [-1,1]) {
      const x=300+side*(207+m*20);
      draw.beginPath();
      draw.moveTo(x,328+dy*13);
      draw.lineTo(x+side*13,328+dy*22);
      draw.stroke();
    }
    draw.restore();
  }

  async function create(canvas,id,name,locale,{ink=wine, patties=1}={}) {
    const recipe=recipes[id];
    if(!recipe) throw new Error('Unknown burger.');
    const finalPhoto=photos[id];
    const stack = recipe.flatMap(key => key === 'beef' ? Array(patties).fill(key) : [key]);
    let extraLayers = 0;
    const pendingLayers=stack.map(async (key,index)=>{
      const piece=pieces[key];
      const topOffset = extraLayers * 49;
      if (key === 'beef' && stack[index+1] === 'beef') extraLayers++;
      const image=await loadImage(atlases[piece.atlas]);
      const start=140+index*(id==='classic'?500:458);
      const top=(key==='top'&&id!=='classic'?193:piece.top) - topOffset;
      return { part:isolate(image,piece), label:piece[locale], width:piece.size[0], height:piece.size[1],
        top,start,end:start+(key==='top'?540:472) };
    });
    const [layers,photo] = await Promise.all([
      Promise.all(pendingLayers),
      loadImage(finalPhoto.url),
      document.fonts.load(locale==='ar'?'88px Panorama':'64px Anton',name),
    ]);
    const [sx,sy,sw,sh]=finalPhoto.box;
    const scale=Math.min(465/sw,432/sh);
    const w=sw*scale,h=sh*scale;
    const title=locale==='ar'?name:name.toUpperCase();
    const draw=canvas.getContext('2d');
    canvas.width=canvasWidth;
    canvas.height=canvasHeight;
    const land=layers.at(-1).end;
    const final=land+120;
    const duration=final+1680;


    function render(time) {
      draw.clearRect(0,0,canvasWidth,canvasHeight);
      draw.save();
      draw.beginPath();
      draw.rect(0,181,600,468);
      draw.clip();
      draw.save();
      draw.globalAlpha=smooth((time-145)/490)*.27;
      draw.filter='blur(11px)';
      draw.fillStyle='#000';
      draw.beginPath();
      draw.ellipse(300,615,177,17,0,0,Math.PI*2);
      draw.fill();
      draw.restore();
      const assembled=patties === 1 ? smooth((time-final)/300) : 0;
      draw.save();
      if (patties > 1) {
        const stackScale = 1 - (patties - 1) * .035;
        draw.translate(300,620);
        draw.scale(stackScale,stackScale);
        draw.translate(-300,-620);
      }
      layers.forEach((layer,index)=>drop(draw,layer,time,1-assembled,index));
      draw.restore();
      if(assembled>0) {
        draw.globalAlpha=assembled;
        draw.drawImage(photo,sx,sy,sw,sh,300-w/2,618-h,w,h);
        draw.globalAlpha=1;
      }
      impact(draw,time,land,ink);
      draw.restore();

      const index=Math.max(0,layers.findLastIndex(layer=>time>=layer.start));
      caption(draw,time>=final+190?title:layers[index].label,ink,locale);
      layers.forEach((_,i)=>{
        draw.globalAlpha=i<=index?1:.35;
        draw.fillStyle=ink;
        draw.beginPath();
        const step=locale==='ar'?layers.length-1-i:i;
        draw.arc(300+(step-(layers.length-1)/2)*20,700,i===index?6:4,0,Math.PI*2);
        draw.fill();
        draw.globalAlpha=1;
      });
    }

    return {render,duration,land};
  }

  return {create};
})();
