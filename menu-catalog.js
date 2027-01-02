const menuCategories = [
  { id:'burgers', label:'filterBeef', includes:['burgers'] },
  { id:'chicken', label:'catChicken', includes:['chicken'] },
  { id:'meals', label:'catMeals', includes:['meals'] },
  { id:'sides', label:'filterSides', includes:['fries','drinks'] },
];

const ingredientNames = {
  brioche: {en:'Brioche', ar:'بريوش'},
  mustard: {en:'Mustard', ar:'مستردة'},
  lettuce: {en:'Lettuce', ar:'خس'},
  patty: {en:'Beef patty', ar:'لحمة'},
  cheddar: {en:'Cheddar slice', ar:'سلايز شيدر'},
  ketchup: {en:'Ketchup', ar:'كاتشب'},
  hazzora: {en:'Hazzora sauce', ar:'حزورة صوص'},
  mushrooms: {en:'Mushrooms', ar:'مشروم'},
  onion: {en:'Caramelized onions', ar:'بصل مكرمل'},
  mushroomSauce: {en:'Mushroom sauce', ar:'صوص مشروم'},
  bacon: {en:'Smoked bacon', ar:'بيكون مدخن'},
  bbq: {en:'BBQ sauce', ar:'باربكيو صوص'},
  ranch: {en:'Ranch', ar:'رانش'},
  pickles: {en:'Pickles', ar:'خيار مخلل'},
  chicken: {en:'Chicken pieces', ar:'قطع فراخ'},
  cheddarSauce: {en:'Cheddar sauce', ar:'صوص شيدر'},
  honeyMustard: {en:'Honey mustard', ar:'هاني مسترد'},
  coleslaw: {en:'Coleslaw', ar:'كول سلو'},
  turkey: {en:'Smoked turkey', ar:'تركي مدخّن'},
  creamyOnion: {en:'Creamy onion sauce', ar:'صوص كريمي أونيون'},
};

const sandwichSizes = ['single','double'];
const servings = {single:1, double:2};

// tone picks the colour block behind an item: red, cheddar or dark (see .tone-* in style.css).
const menu = [
  {
    id:'classic', tone:'dark', category:'burgers', sizes:sandwichSizes, photo:'assets/classic-burger.webp',
    en:['Classic Smash','Smashed beef, melted cheddar and crisp lettuce on soft brioche, with mustard and ketchup.'],
    ar:['كلاسيك سماش','سماش لحم مع شيدر سايح وخس مقرمش، في عيش بريوش طري مع مستردة وكاتشب.'],
    ingredients:['brioche','mustard','lettuce','patty','cheddar','ketchup'],
  },
  {
    id:'mush', tone:'dark', category:'burgers', sizes:sandwichSizes, photo:'assets/mush-melt.webp',
    en:['Mush Melt','Mushrooms, caramelized onions and melted cheddar over smashed beef, with mushroom sauce and Hazzora sauce.'],
    ar:['ماش ميلت','سماش لحم بالشيدر السايح والمشروم والبصل المكرمل، مع صوص المشروم وصوص حزورة.'],
    ingredients:['brioche','hazzora','lettuce','patty','cheddar','mushrooms','onion','mushroomSauce'],
  },
  {
    id:'smokey', tone:'dark', category:'burgers', sizes:sandwichSizes, photo:'assets/smokey-boss.webp',
    en:['Smokey Boss','Smoked bacon and caramelized onions over smashed beef and cheddar, finished with BBQ sauce and Hazzora sauce.'],
    ar:['سموكي بوس','سماش لحم بالشيدر والبيكون المدخّن والبصل المكرمل، مع صوص الباربكيو وصوص حزورة.'],
    bun:'بريوش محمص بالزبدة', title:'سموكـي بوس',
    ingredients:['brioche','hazzora','lettuce','patty','cheddar','bacon','onion','bbq'],
  },
  {
    id:'nashville', tone:'red', category:'chicken', sizes:sandwichSizes, photo:'assets/dish-nashville.webp',
    en:['Classic Nashville','Crispy chicken with ranch, tangy pickles, lettuce and cheddar sauce on a brioche bun.'],
    ar:['كلاسيك ناشفيل','فراخ مقرمشة مع رانش وخيار مخلل وخس وصوص شيدر، في عيش بريوش طري.'],
    ingredients:['brioche','ranch','lettuce','pickles','chicken','cheddarSauce'],
  },
  {
    id:'honey-crunch', tone:'red', category:'chicken', sizes:sandwichSizes, photo:'assets/dish-honey-crunch.webp',
    en:['Honey Crunch','Crispy chicken and coleslaw on brioche, with sweet-tangy honey mustard and cheddar sauce.'],
    ar:['هاني كرانش','فراخ مقرمشة وكول سلو في عيش بريوش، مع هاني مسترد وصوص شيدر.'],
    ingredients:['brioche','honeyMustard','lettuce','pickles','chicken','coleslaw','cheddarSauce'],
  },
  {
    id:'creamy-onion', tone:'red', category:'chicken', sizes:sandwichSizes, photo:'assets/dish-creamy-onion.webp',
    en:['Creamy Onion','Crispy chicken and smoked turkey on brioche, with ranch and creamy onion sauce.'],
    ar:['كريمي أونيون','فراخ مقرمشة وتركي مدخّن في عيش بريوش، مع رانش وصوص بصل كريمي.'],
    ingredients:['brioche','ranch','lettuce','pickles','chicken','turkey','creamyOnion'],
  },
  {
    id:'hot-sandwich', tone:'dark', category:'chicken', photo:'assets/dish-hot-sandwich.webp', comingSoon:true,
    en:['Bloody Hell / Volcano','Our hot sandwich joins the menu after the first week.'],
    ar:['بلادي هيل / فولكانو','ساندوتش حزورة الحار هينزل في المنيو بعد أول أسبوع.'],
  },
  {
    id:'solo-meal', tone:'dark', category:'meals', sauceCount:1, photo:'assets/dish-solo-meal.webp',
    en:['Solo Meal','Three pieces of chicken with medium fries and your choice of sauce.'],
    ar:['سولو ميل','وجبة 3 قطع فراخ مع بطاطس وسط وصوص من اختيارك.'],
    contents:{
      en:['3 chicken pieces','Medium fries','2 dinner rolls','Coleslaw','1 sauce of your choice','Ketchup'],
      ar:['3 قطع فراخ','بطاطس وسط','2 عيش رول','كول سلو','صوص واحد من اختيارك','كاتشب'],
    },
  },
  {
    id:'share-meal', tone:'dark', category:'meals', sauceCount:2, photo:'assets/dish-share-meal.webp',
    en:['Share Meal','Six pieces of chicken with large fries and two sauces of your choice.'],
    ar:['شير ميل','وجبة 6 قطع فراخ مع بطاطس كبيرة وصوصين من اختيارك.'],
    contents:{
      en:['6 chicken pieces','Large fries','4 dinner rolls','2 portions of coleslaw','2 sauces of your choice','Ketchup'],
      ar:['6 قطع فراخ','بطاطس كبيرة','4 عيش رول','2 كول سلو','صوصين من اختيارك','كاتشب'],
    },
  },
  {
    id:'og-fries', tone:'dark', category:'fries',photo:'assets/dish-og-fries.webp',
    en:['OG Fries','Golden, crisp fries served plain.'],
    ar:['بطاطس OG','بطاطس مقلية ومقرمشة سادة.'],
  },
  {
    id:'cheese-fries', tone:'dark', category:'fries',photo:'assets/dish-cheese-fries.webp',
    en:['Cheese Fries','Crisp fries topped with cheese.'],
    ar:['بطاطس بالجبنة','بطاطس مقرمشة وعليها جبنة.'],
  },
  {
    id:'smash-fries', tone:'dark', category:'fries',photo:'assets/dish-smash-fries.webp',
    en:['Smash Fries','Loaded fries with smashed beef.'],
    ar:['سماش فرايز','بطاطس مقرمشة وعليها لحم سماش.'],
  },
  {
    id:'chicken-fries', tone:'dark', category:'fries',photo:'assets/dish-chicken-fries.webp',
    en:['Chicken Fries','Loaded fries topped with crispy chicken pieces.'],
    ar:['تشيكن فرايز','بطاطس مقرمشة وعليها قطع فراخ مقرمشة.'],
  },
  {
    id:'v-cola', tone:'red', category:'drinks',photo:'assets/dish-v-cola.webp',
    en:['V Cola','A fizzy cola to go with your meal.'],
    ar:['ڤي كولا','مشروب كولا غازي مع طلبك.'],
  },
];

const menuById = new Map(menu.map(item => [item.id, item]));
