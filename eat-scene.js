// Eats the hero burger bite by bite on a canvas. render(time) draws one moment.
const BurgerEat = (() => {
  const size = 900;
  const radius = 160;
  const bites = [
    [815,235],[800,480],[590,165],[770,740],[575,415],[555,690],
    [365,175],[345,440],[335,710],[130,255],[115,500],[130,755],
  ];
  const crumbColors = ['#ca6d22','#e89b39','#893a0f','#ffb71b','#6fae2c','#fff1d6'];
  let at = 0;
  const times = bites.map((_,index) => {
    const now = at;
    at += Math.max(230,430-index*24);
    return now;
  });
  const crumbLife = 620;
  const duration = times.at(-1)+crumbLife;

  // Fixed pseudo-random values keep every replay identical.
  const noise = seed => { const n = Math.sin(seed*127.1)*43758.5453; return n-Math.floor(n); };

  function create(canvas,image) {
    const draw = canvas.getContext('2d');
    const food = document.createElement('canvas');
    canvas.width = canvas.height = food.width = food.height = size;
    const plate = food.getContext('2d');
    let eaten = 0;

    function refill() {
      plate.globalCompositeOperation = 'source-over';
      plate.clearRect(0,0,size,size);
      plate.drawImage(image,0,0,size,size);
      eaten = 0;
    }

    function takeBite(index) {
      const [x,y] = bites[index];
      plate.globalCompositeOperation = 'destination-out';
      plate.beginPath();
      plate.arc(x,y,radius,0,Math.PI*2);
      plate.fill();
      for (let tooth=0; tooth<11; tooth++) {
        const angle = tooth/11*Math.PI*2+index*.4;
        plate.beginPath();
        plate.arc(x+Math.cos(angle)*(radius-8),y+Math.sin(angle)*(radius-8),43,0,Math.PI*2);
        plate.fill();
      }
      if (index===bites.length-1) plate.clearRect(0,0,size,size);
    }

    function render(time) {
      const due = times.filter(start => time>=start).length;
      if (due<eaten) refill();
      while (eaten<due) takeBite(eaten++);
      const since = time-times[Math.max(0,due-1)];
      const tug = Math.exp(-since/85);
      draw.clearRect(0,0,size,size);
      draw.save();
      draw.translate(size/2,size*.92);
      draw.rotate((due%2?1:-1)*.028*tug);
      draw.scale(1+.02*tug,1-.035*tug);
      draw.drawImage(food,-size/2,-size*.92);
      draw.restore();

      bites.slice(0,due).forEach(([x,y],index) => {
        const life = (time-times[index])/crumbLife;
        if (life>=1) return;
        draw.globalAlpha = 1-life*life;
        for (let k=0; k<9; k++) {
          const seed = index*9+k+1;
          const angle = noise(seed)*Math.PI*2;
          const reach = 70+noise(seed+200)*150;
          const r = 5+noise(seed+400)*8;
          draw.fillStyle = crumbColors[k%crumbColors.length];
          draw.beginPath();
          draw.ellipse(x+Math.cos(angle)*reach*life,y+Math.sin(angle)*reach*life-60*life+260*life*life,r,r*.75,angle+life*4,0,Math.PI*2);
          draw.fill();
        }
        draw.globalAlpha = 1;
      });
    }

    refill();
    return {render,duration};
  }
  return {create};
})();
