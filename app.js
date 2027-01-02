const translations = {
  en: {
    slabBunA: 'SOFT', slabBunB: 'BRIOCHE', slabCheddarA: 'MELTED', slabCheddarB: 'CHEDDAR', slabBeefA: 'SMASHED', slabBeefB: 'BEEF', slabLettuceA: 'CRISP', slabLettuceB: 'LETTUCE', slabSauceA: 'MUSTARD', slabSauceB: 'KETCHUP', finalA: 'CLASSIC', finalB: 'SMASH',
    languageName: 'Language',
    skip: 'Skip to the menu', navMenu: 'Menu', navVisit: 'Contact', tray: 'My order',
    riddleTitle: 'Guess what?', riddleAsk: 'Look at the shadow, read what’s inside, and name the sandwich.', riddlePhoto: 'The shadow of a mystery sandwich',
    riddleRight: name => `That’s it. ${name}!`, riddleWrong: 'Not that one. Here’s another clue.', riddleNext: 'Another riddle',
    suggestTitle: 'Complete your order', noteLabel: 'Order notes', notePlaceholder: 'For example: no onions',
    heroFirst: 'REAL', heroSecond: 'SMASH',
    heroText: 'At Hazzora, smash burgers and crispy chicken come on soft brioche. Pick your stack, add a side, and order on WhatsApp.', browse: 'Explore the menu',
    bite: 'Take a bite', eating: 'Nom nom', resetBite: 'New burger', eaten: 'You finished the burger and found the hidden cola.', giftFirst: 'COLA', giftSecond: 'FOUND',
    featured: 'Classic Smash', menuTitle: 'THE MENU',
    catBurgers: 'Burgers', catChicken: 'Chicken', catMeals: 'Meals', catFries: 'Fries', catDrinks: 'Drinks',
    filterAll: 'All', filterBeef: 'Beef burgers', filterSides: 'Sides & drinks',
    filterLabel: 'Menu sections',
    mascotTitleFirst: 'One bite', mascotTitleSecond: 'says it all',
    mascotText: 'A soft brioche bun, crisp edges and melted cheddar. That’s what makes a Classic Smash.', mascotReplay: 'Watch again',
    mascotArt: 'The Hazzora mascot in a red cap takes a bite of a burger, chews, and winks.',
    visitTitle: 'HUNGRY?',
    visitText: 'Talk to Hazzora on WhatsApp about your order, the address, or opening hours.',
    backTop: 'Back to top', preview: 'Review before sending', trayTitle: 'YOUR ORDER',
    total: 'Items', subtotal: 'Total', samplePrices: 'Preview prices', samplePrice: 'Preview price',
    copyOrder: 'Copy order summary', close: 'Close your order', empty: 'Your order is empty. Pick something from the menu.',
    shareOrder: 'Share order on WhatsApp', whatsappOrder: 'Open order in WhatsApp', whatsappGreeting: 'Hi Hazzora, I’d like to order:',
    copied: 'Order summary copied.', manualCopy: 'Select and copy the summary below.', summary: 'Hazzora order',
    orderSummary: 'Order summary', home: 'Hazzora home', navigation: 'Main navigation',
    photo: 'Classic burger with cheddar, lettuce, mustard and ketchup',
    added: name => `${name} added to your order.`, add: name => `Add ${name} to your order`, quickAdd: 'Add',
    decrease: name => `Remove one ${name}`, increase: name => `Add one ${name}`,
    layers: 'Details', watchItem: name => `Details and animation for ${name}`, openBuild: name => `${name} details`, closeBuild: 'Close details', ingredients: 'Ingredients', mealIncludes: 'What’s in the meal',
    buildAdd: 'Add to order', replay: 'Watch again', pause: 'Pause', resume: 'Resume',
    loadingBuild: 'Loading…', failedBuild: 'The animation didn’t load. Close this window and open it again.',
    contactWhatsApp: 'Contact us on WhatsApp', contactLinks: 'Contact and social media', instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', whatsapp: 'WhatsApp',
    marquee: 'SMASH. CRUNCH. REPEAT.', qty: 'Quantity', previewPrice: 'Preview price',
    remove: name => `Remove ${name} from your order`, lessQty: 'One less', moreQty: 'One more',
    addCount: (count, total) => (count === 1 ? 'Add to order' : `Add ${count} to order`) + (total ? ` (${total})` : ''),
    addedCount: (count, name) => count === 1 ? `${name} added to your order.` : `${count} × ${name} added to your order.`,
    inOrder: count => `Items in your order: ${count}.`,
    openTray: count => `Open my order, ${count} items`,
    configure: 'Choose sauces', chooseSize: 'Choose size', size: 'Stack size', single: 'Single', double: 'Double',
    patties: count => count === 1 ? '1 beef patty' : `${count} beef patties`,
    chickenPieces: count => count === 1 ? '1 piece of chicken' : `${count} pieces of chicken`,
    sauce: 'Sauce', sauceChoice: 'Choose a sauce', sauceOptional: 'Sauce choices (optional)',
    comingSoon: 'Coming soon', priceOnRequest: 'Price on request', confirmTotal: 'Confirm on WhatsApp',
    pleaseConfirm: 'Please confirm the prices for the items marked “Price on request”.',
    orderingTitle: 'How to order',
    orderingChoose: 'Build your order',
    orderingChooseText: 'Pick your items, choose your sandwich size or meal sauces, and set the quantities.',
    orderingSend: 'Review and send',
    orderingSendText: 'Open My order to review your choices. Then open the draft in WhatsApp and tap Send.',
    orderingQuestions: 'Good to know',
    sizeQuestion: 'What’s the difference between Single and Double?',
    sizeAnswer: 'A Single has one beef patty or one piece of chicken. A Double has two.',
    sauceQuestion: 'How many sauces can I choose?',
    sauceAnswer: 'Choose one sauce for the Solo Meal or two for the Share Meal. Both come with ketchup.',
    priceQuestion: 'How are prices confirmed?',
    priceAnswer: 'We’ll confirm items marked “Price on request” on WhatsApp.',
    orderHint: 'WhatsApp opens with your order ready to review and send.',
  },
  ar: {
    slabBunA: 'بريوش', slabBunB: 'طري', slabCheddarA: 'شيدر', slabCheddarB: 'سايح', slabBeefA: 'لحم', slabBeefB: 'سماش', slabLettuceA: 'خس', slabLettuceB: 'مقرمش', slabSauceA: 'مستردة', slabSauceB: 'وكاتشب', finalA: 'كلاسيك', finalB: 'سماش',
    languageName: 'اللغة',
    skip: 'روح للمنيو', navMenu: 'المنيو', navVisit: 'كلّمنا', tray: 'طلبي',
    riddleTitle: 'حزّر فزّر', riddleAsk: 'شوف الضل واقرا المكونات، وقول أنا مين؟', riddlePhoto: 'ضل ساندوتش مجهول',
    riddleRight: name => `برافو عليك، ${name}!`, riddleWrong: 'لأ مش ده. خد مكوّن كمان.', riddleNext: 'حزورة تانية',
    suggestTitle: 'كمّل طلبك', noteLabel: 'ملاحظات على الطلب', notePlaceholder: 'مثلًا: من غير بصل',
    heroFirst: 'سماش', heroSecond: 'على أصوله',
    heroText: 'في حزورة بنقدّم سماش برجر وفراخ مقرمشة في عيش بريوش طري. اختار حجم الساندوتش والإضافات واطلب على واتساب.', browse: 'شوف المنيو',
    bite: 'خد قضمة', eating: 'هم هم هم', resetBite: 'رجّع البرجر', eaten: 'خلّصت البرجر ولقيت مفاجأة الكولا.', giftFirst: 'مفاجأة', giftSecond: 'الكولا',
    featured: 'كلاسيك سماش', menuTitle: 'المنيو',
    catBurgers: 'برجر', catChicken: 'فراخ', catMeals: 'وجبات', catFries: 'فرايز', catDrinks: 'مشروبات',
    filterAll: 'الكل', filterBeef: 'برجر لحم', filterSides: 'سايدز ومشروبات',
    filterLabel: 'أقسام المنيو',
    mascotTitleFirst: 'قضمة وتفهم', mascotTitleSecond: 'الحكاية',
    mascotText: 'عيش بريوش طري، أطراف مقرمشة وشيدر سايح. دي قضمة الكلاسيك سماش.', mascotReplay: 'شوفها تاني',
    mascotArt: 'ماسكوت حزورة بالكاب الأحمر بياخد قضمة من البرجر ويمضغ، وبعدها يغمز بعين واحدة.',
    visitTitle: 'جعان؟',
    visitText: 'كلّم حزورة على واتساب لو عندك سؤال عن طلبك أو عن العنوان ومواعيد الشغل.',
    backTop: 'أول الصفحة', preview: 'راجع طلبك قبل الإرسال', trayTitle: 'طلبك',
    total: 'عدد الأصناف', subtotal: 'الإجمالي', samplePrices: 'أسعار تجريبية', samplePrice: 'سعر تجريبي',
    copyOrder: 'انسخ ملخص الطلب', close: 'اقفل الطلب', empty: 'طلبك لسه فاضي. اختار اللي يعجبك من المنيو.',
    shareOrder: 'شارك الطلب على واتساب', whatsappOrder: 'افتح الطلب على واتساب', whatsappGreeting: 'أهلًا حزورة، عايز أطلب:',
    copied: 'ملخص الطلب اتنسخ.', manualCopy: 'حدّد النص اللي تحت وانسخه.', summary: 'طلب حزورة',
    orderSummary: 'ملخص الطلب', home: 'حزورة، أول الصفحة', navigation: 'روابط الصفحة',
    photo: 'برجر كلاسيك بالشيدر والخس والمستردة والكاتشب',
    added: name => `${name} اتضاف لطلبك.`, add: name => `أضف ${name} للطلب`, quickAdd: 'أضف',
    decrease: name => `قلّل كمية ${name}`, increase: name => `زوّد كمية ${name}`,
    layers: 'التفاصيل', watchItem: name => `تفاصيل وحركة ${name}`, openBuild: name => `تفاصيل ${name}`, closeBuild: 'اقفل التفاصيل', ingredients: 'المكونات', mealIncludes: 'محتويات الوجبة',
    buildAdd: 'أضف للطلب', replay: 'شوفه تاني', pause: 'وقّف', resume: 'كمّل',
    loadingBuild: 'ثانية واحدة…', failedBuild: 'الحركة ما اتحمّلتش. اقفل الشباك وافتحه تاني.',
    contactWhatsApp: 'كلّمنا على واتساب', contactLinks: 'التواصل والسوشيال ميديا', instagram: 'إنستجرام', facebook: 'فيسبوك', tiktok: 'تيك توك', whatsapp: 'واتساب',
    marquee: 'سماش. قرمشة. وقضمة تاني.', qty: 'الكمية', previewPrice: 'سعر تجريبي',
    remove: name => `شيل ${name} من الطلب`, lessQty: 'واحد أقل', moreQty: 'واحد زيادة',
    addCount: (count, total) => (count === 1 ? 'أضف للطلب' : `أضف ${count} للطلب`) + (total ? ` (${total})` : ''),
    addedCount: (count, name) => count === 1 ? `${name} اتضاف لطلبك.` : `اتضاف ${count} × ${name} لطلبك.`,
    inOrder: count => `عدد الأصناف في طلبك: ${count}.`,
    openTray: count => `افتح طلبي، ${count} أصناف`,
    configure: 'اختار الصوص', chooseSize: 'اختار الحجم', size: 'حجم الساندوتش', single: 'سينجل', double: 'دابل',
    patties: count => count === 1 ? 'قطعة لحم واحدة' : 'قطعتين لحم',
    chickenPieces: count => count === 1 ? 'قطعة فراخ واحدة' : 'قطعتين فراخ',
    sauce: 'صوص', sauceChoice: 'اختار الصوص', sauceOptional: 'اختيار الصوص (اختياري)',
    comingSoon: 'قريبًا', priceOnRequest: 'السعر عند الطلب', confirmTotal: 'يتأكد على واتساب',
    pleaseConfirm: 'من فضلك أكد أسعار الأصناف المكتوب قدامها «السعر عند الطلب».',
    orderingTitle: 'إزاي تطلب؟',
    orderingChoose: 'جهّز طلبك',
    orderingChooseText: 'اختار الأصناف وحجم الساندوتش أو صوص الوجبة، وحدّد الكميات اللي تناسبك.',
    orderingSend: 'راجع وابعت',
    orderingSendText: 'افتح «طلبي» وراجع اختياراتك. افتح مسودة الطلب على واتساب واضغط إرسال.',
    orderingQuestions: 'أسئلة عن الطلب',
    sizeQuestion: 'إيه الفرق بين السينجل والدابل؟',
    sizeAnswer: 'السينجل فيه قطعة واحدة من اللحم أو الفراخ حسب الساندوتش. الدابل فيه قطعتين.',
    sauceQuestion: 'أقدر أختار كام صوص؟',
    sauceAnswer: 'اختار صوص واحد للسولو ميل، أو صوصين للشير ميل. الكاتشب بييجي مع الوجبتين.',
    priceQuestion: 'إزاي أتأكد من الأسعار؟',
    priceAnswer: 'سعر الأصناف المكتوب عندها «السعر عند الطلب» بيتأكد على واتساب.',
    orderHint: 'واتساب هيفتح الطلب جاهز للمراجعة والإرسال.',
  },
};

const select = selector => document.querySelector(selector);
const selectAll = selector => Array.from(document.querySelectorAll(selector));
const storageKey = 'smash-club-preview-v1';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const tray = select('#tray');
const trayToggle = select('#tray-toggle');
const counter = select('#tray-count');
const menuGrid = select('#menu-grid');
const tabs = select('#menu-tabs');
const orderBar = select('#order-bar');
const copyStatus = select('#copy-status');
const copyFallback = select('#copy-fallback');
const whatsappLink = select('#order-whatsapp');
const buildDialog = select('#build-dialog');
const buildCanvas = select('#build-canvas');
const buildMessage = select('#build-message');
const buildReplay = select('#build-replay');
const buildPause = select('#build-pause');
const buildFeedback = select('#build-feedback');
let saved;
try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch { /* Storage is optional. */ }
let language = saved?.language === 'en' ? 'en' : 'ar';
const bag = restoreOrder(saved);
let orderNote = typeof saved?.note === 'string' ? saved.note.slice(0, 200) : '';
let priorFocus;
let buildFocus, buildItem, buildPlayer, buildFrame;
let buildSize;
let buildVersion = 0;
let buildQuantity = 1;
let buildPlaying = false;
let buildTime = 0;
let buildAuto = true;
const buildLoop = createMotionLoop(buildCanvas, () => {
  if (buildDialog.open) playBuild();
}, {gap:5500});

function persist() {
  const lines = [...bag.values()].map(({item,size,sauces,quantity}) => ({id:item.id,size,sauces,quantity}));
  try { localStorage.setItem(storageKey, JSON.stringify({language,lines,note:orderNote})); } catch { /* The current session still works. */ }
}

function t(key) { return translations[language][key]; }
function nameOf(item) { return item[language][0]; }
const numberFormat = new Intl.NumberFormat('en-EG');
function number(value) { return numberFormat.format(value); }
function money(value) { return `${number(value)}\u00a0${language === 'ar' ? 'ج.م.' : 'EGP'}`; }
function ingredientList(item, size) {
  if (item.contents) return item.contents[language];
  return (item.ingredients || []).map(key => {
    if (key === 'patty') return t('patties')(servings[size]);
    if (key === 'chicken') return t('chickenPieces')(servings[size]);
    return ingredientNames[key][language];
  });
}

function makeChoice(item, size = item.sizes?.[0] || '', sauces = []) {
  return {
    item, size,
    sauces: Array.from({length:item.sauceCount || 0}, (_, index) => {
      const sauce = sauces?.[index];
      return typeof sauce === 'string' ? sauce.replace(/\s+/g,' ').trim().slice(0,60) : '';
    }),
  };
}

function choiceKey({item,size,sauces}) {
  return JSON.stringify([item.id,size,...sauces]);
}

function restoreOrder(savedOrder) {
  const previous = Array.isArray(savedOrder?.lines) ? savedOrder.lines :
    Object.entries(savedOrder?.items || {}).map(([id,quantity]) => ({id,quantity}));
  const restored = new Map();
  for (const entry of previous) {
    if (!entry) continue;
    const item = menuById.get(entry.id);
    if (!item || item.comingSoon || !Number.isInteger(entry.quantity) || entry.quantity < 1 || entry.quantity > 99) continue;
    if (entry.size && !item.sizes?.includes(entry.size)) continue;
    const choice = makeChoice(item,entry.size,entry.sauces);
    restored.set(choiceKey(choice),{...choice,quantity:entry.quantity});
  }
  return restored;
}

function priceOf({item,size}) {
  const config = HazzoraConfig.prices[item.id];
  const price = typeof config === 'object' ? config?.[size] : size && size !== item.sizes?.[0] ? null : config;
  return Number.isFinite(price) && price >= 0 ? price : null;
}

function itemLabel({item,size}) {
  return size ? `${nameOf(item)} · ${t(size)}` : nameOf(item);
}

function sauceLabel({sauces}) {
  const preferences = sauces.flatMap((sauce,index) => {
    if (!sauce) return [];
    const name = ingredientNames[sauce]?.[language] || sauce;
    return [`${t('sauce')} ${index+1}: ${name}`];
  });
  return preferences.join(language === 'ar' ? '، ' : ', ');
}

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function countItems() { return [...bag.values()].reduce((sum, line) => sum + line.quantity, 0); }
function subtotal() {
  let total = 0;
  for (const line of bag.values()) {
    const price = priceOf(line);
    if (price === null) return null;
    total += price * line.quantity;
  }
  return total;
}

function hasPreviewPrices() {
  return HazzoraConfig.pricesAreExamples && [...bag.values()].some(line => priceOf(line) !== null);
}

function orderMessage(heading) {
  const lines = [...bag.values()].flatMap(line => {
    const price = priceOf(line);
    const title = `${number(line.quantity)} × ${itemLabel(line)} - ${price === null ? t('priceOnRequest') : money(price*line.quantity)}`;
    const sauces = sauceLabel(line);
    return sauces ? [title, `  ${sauces}`] : [title];
  });
  const total = subtotal();
  const summary = [heading, '', ...lines, '', `${t('total')}: ${number(countItems())}`, `${t('subtotal')}: ${total === null ? t('confirmTotal') : money(total)}`];
  if (orderNote.trim()) summary.push(`${t('noteLabel')}: ${orderNote.trim()}`);
  if (total === null) summary.push(t('pleaseConfirm'));
  if (hasPreviewPrices()) summary.push(t('samplePrices'));
  return summary.join('\n');
}

const configuredWhatsapp = HazzoraConfig.whatsappNumber;
const whatsappRecipient = /^[1-9]\d{6,14}$/.test(configuredWhatsapp) ? configuredWhatsapp : '';

function updateWhatsAppLink() {
  select('#order-whatsapp-label').textContent = t(whatsappRecipient ? 'whatsappOrder' : 'shareOrder');
  if (!bag.size) {
    whatsappLink.removeAttribute('href');
    return;
  }
  const text = encodeURIComponent(orderMessage(t('whatsappGreeting')));
  whatsappLink.href = `https://wa.me/${whatsappRecipient}?text=${text}`;
}

function renderContactLinks() {
  const sections = select('#footer-sections');
  sections.setAttribute('aria-label', select('#menu-title').textContent.trim());
  sections.replaceChildren(...[...selectAll('.menu-tabs a'), select('a[href="#riddle"]')].filter(Boolean).map(tab => {
    const link = node('a','',tab.textContent);
    link.href = tab.getAttribute('href');
    return link;
  }));
  const footer = select('#footer-links');
  const contact = select('#visit-contact');
  const links = [];
  if (whatsappRecipient) {
    contact.href = `https://wa.me/${whatsappRecipient}`;
    contact.hidden = false;
    links.push(['whatsapp',contact.href]);
  }
  for (const [platform,url] of Object.entries(HazzoraConfig.socials)) {
    if (!url || !t(platform)) continue;
    try {
      const destination = new URL(url);
      if (destination.protocol === 'https:') links.push([platform,destination.href]);
    } catch { /* Unconfigured social links stay hidden. */ }
  }
  footer.setAttribute('aria-label',t('contactLinks'));
  footer.hidden = links.length===0;
  footer.replaceChildren(...links.map(([platform,url]) => {
    const link = node('a','',t(platform));
    link.href=url;
    link.target='_blank';
    link.rel='noopener noreferrer';
    return link;
  }));
}

function setLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.title = language === 'ar' ? 'حزورة | المنيو والطلب' : 'Hazzora | Menu & orders';
  selectAll('[data-t]').forEach(element => {
    element.textContent = t(element.dataset.t);
  });
  select('#locale').setAttribute('aria-label', t('languageName'));
  selectAll('[data-language]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
  selectAll('.brand').forEach(link => link.setAttribute('aria-label', t('home')));
  select('.main-nav').setAttribute('aria-label', t('navigation'));
  tabs.setAttribute('aria-label', t('filterLabel'));
  select('#tray-close').setAttribute('aria-label', t('close'));
  select('#build-close').setAttribute('aria-label', t('closeBuild'));
  copyFallback.setAttribute('aria-label', t('orderSummary'));
  select('#mascot-scene-art').setAttribute('aria-label', t('mascotArt'));
  select('.hero-burger').alt = t('photo');
  const heroPrice = priceOf(makeChoice(menu[0]));
  select('#final-price').textContent = heroPrice === null ? t('priceOnRequest') : money(heroPrice);
  selectAll('[data-t="samplePrices"],[data-t="samplePrice"]').forEach(label => { label.hidden = !HazzoraConfig.pricesAreExamples; });
  Motion.marquee(t('marquee'), 'assets/mascot.webp');
  Hero.sync();
  syncMascotSceneToggle();
  Riddle.sync();
  renderMenu();
  renderContactLinks();
  document.documentElement.classList.remove('switching');
  fitTitles();
  renderTray();
  syncQuantity();
  Motion.spy(tabs);
}

function orderButton(item) {
  const settings = item.sizes || item.sauceCount;
  const button = node('button','button card-add',settings ? t(item.sizes ? 'chooseSize' : 'configure') : t('quickAdd'));
  button.type = 'button';
  if (settings) {
    button.dataset.build = item.id;
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-label',`${button.textContent} · ${nameOf(item)}`);
  } else {
    button.dataset.add = item.id;
    button.setAttribute('aria-label',t('add')(nameOf(item)));
  }
  return button;
}

function detailsButton(item) {
  const button = node('button','card-build',t('layers'));
  button.type = 'button';
  button.dataset.build = item.id;
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-label',t('watchItem')(nameOf(item)));
  return button;
}

// The red English word is painted in when its title first comes into view.
const titleWatch = 'IntersectionObserver' in window && !reducedMotion.matches ? new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
    entry.target.classList.add('seen');
    titleWatch.unobserve(entry.target);
  }
}, {rootMargin:'0px 0px -14% 0px'}) : null;
function watchTitles() {
  for (const title of selectAll('.duo>span[data-en]:not(.seen)')) titleWatch ? titleWatch.observe(title) : title.classList.add('seen');
}

// Keeps each Arabic title on one line and prints its English name behind it, a little narrower.
const ruler = document.createElement('canvas').getContext('2d');
function fitTitles() {
  watchTitles();
  if (language !== 'ar') return;
  ruler.font = '100px Anton';
  const titles = selectAll('.duo>span');
  titles.forEach(title => title.style.setProperty('--fit', 1));
  const sizes = titles.map(title => ({room: title.parentElement.clientWidth, wide: title.offsetWidth, em: parseFloat(getComputedStyle(title).fontSize)}));
  titles.forEach((title, index) => {
    const {room, wide, em} = sizes[index];
    const fit = Math.min(1, room / wide);
    title.style.setProperty('--fit', fit.toFixed(3));
    if (!title.dataset.en) return;
    const english = ruler.measureText(title.dataset.en.toUpperCase()).width / 100;
    // Short words like "فراخ" get a readable English size that hangs past the end of the word.
    const size = Math.max(Math.min(wide * fit * .8 / english, em * fit * 1.15), em * fit * .62);
    title.classList.toggle('hang', size * english > wide * fit);
    title.style.setProperty('--en', `${size.toFixed(1)}px`);
  });
}
let fitWidth = 0;
addEventListener('resize', () => { if (innerWidth !== fitWidth) { fitWidth = innerWidth; fitTitles(); } });
Promise.all([document.fonts.load('100px Panorama', 'سماش'), document.fonts.load('100px Anton', 'SMASH')]).then(fitTitles, () => {});

// Panorama Naskh has long endings for some letters: the last word of a title uses them.
function stretch(name) {
  const words = name.split(' ');
  const last = node('span','swash',words.pop());
  return [words.length ? `${words.join(' ')} ` : '', last];
}

// Arabic cards list what is inside, with the brand's four-point star between ingredients.
function writeIngredients(copy, item) {
  const names = item.ingredients.map(key => key === 'brioche' && item.bun || ingredientNames[key].ar);
  copy.replaceChildren(...names.flatMap((name, index) => {
    const part = node('span','',name);
    part.style.whiteSpace = 'nowrap';
    if (index === names.length - 1) return [part];
    const star = node('span','star','✦');
    star.setAttribute('aria-hidden','true');
    part.append(' ', star);
    return [part, ' '];
  }));
}

function renderMenuCard(item) {
  const [name, description] = item[language];
  const card = node('article', `dish dish--${item.category} dish--${item.id} tone-${item.tone}`);
  card.id = item.id;
  const media = node('div','dish-media');
  media.dataset.open = item.id;
  const photo = node('img','dish-photo');
  photo.src = item.photo;
  photo.alt = '';
  photo.loading = 'lazy';
  media.append(photo);
  const label = HazzoraConfig.labels?.[item.id]?.[language];
  if (label) media.append(node('span','dish-label',label));

  const info = node('div','dish-info');
  const heading = node('h4','display duo');
  const title = node('span','');
  title.append(...(language === 'ar' ? stretch(item.title || name) : [name]));
  if (!/[a-z]/i.test(name)) title.dataset.en = item.en[0];
  heading.append(title);
  heading.dataset.open = item.id;
  const copy = node('p','dish-copy',description);
  if (language === 'ar' && item.ingredients) writeIngredients(copy, item);
  info.append(heading,copy);
  if (item.contents) {
    const list = node('ul','dish-contents');
    list.append(...item.contents[language].map(line => node('li','',line)));
    info.append(list);
  }
  const footer = node('div','dish-footer');
  if (item.comingSoon) {
    footer.append(node('span','dish-status',t('comingSoon')),detailsButton(item));
  } else {
    const price = priceOf(makeChoice(item));
    const amount = node('bdi',price === null ? 'dish-price dish-price--ask' : 'dish-price',price === null ? t('priceOnRequest') : money(price));
    amount.dir = document.documentElement.dir;
    const buttons = node('div','dish-actions');
    if (!item.sizes && !item.sauceCount) buttons.append(detailsButton(item));
    buttons.append(orderButton(item));
    footer.append(amount,buttons);
  }
  card.append(media,info,footer);
  return card;
}

function renderMenu() {
  tabs.replaceChildren(...menuCategories.map(category => {
    const link = node('a','',t(category.label));
    link.href = `#${category.id}`;
    return link;
  }));
  menuGrid.replaceChildren(...menuCategories.map(category => {
    const section = node('section',`band band--${category.id}`);
    section.id = category.id;
    const shell = node('div','shell');
    const heading = node('h3','display band-title duo','');
    const title = node('span','',t(category.label));
    title.dataset.en = translations.en[category.label];
    heading.append(title);
    heading.id = `${category.id}-title`;
    section.setAttribute('aria-labelledby',heading.id);
    const list = node('div','dishes');
    list.append(...menu.filter(item => category.includes.includes(item.category)).map(renderMenuCard));
    shell.append(heading,list);
    section.append(shell);
    return section;
  }));
}

// Kept outside the redraw so typing is never interrupted.
const noteField = node('label','order-note');
const noteLabel = node('span','');
const noteInput = node('textarea','');
noteInput.rows = 2;
noteInput.maxLength = 200;
noteInput.value = orderNote;
noteField.append(noteLabel, noteInput);
noteInput.addEventListener('input', () => {
  orderNote = noteInput.value;
  persist();
  updateWhatsAppLink();
});

// Offers fries and a drink only while the order has none.
function renderSuggestions() {
  const has = category => [...bag.values()].some(line => line.item.category === category);
  const ids = [!has('fries') && !has('meals') && 'og-fries', !has('drinks') && 'v-cola'].filter(Boolean);
  if (!ids.length) return [];
  const section = node('section','suggest');
  const row = node('div','suggest-row');
  row.append(...ids.map(id => {
    const item = menuById.get(id);
    const button = node('button','suggest-item');
    button.type = 'button';
    button.dataset.suggest = id;
    button.setAttribute('aria-label', t('add')(nameOf(item)));
    const photo = node('img','');
    photo.src = item.photo;
    photo.alt = '';
    button.append(photo, node('span','',nameOf(item)), node('b','','+'));
    return button;
  }));
  section.append(node('h3','',t('suggestTitle')), row);
  return [section];
}

function renderTray() {
  const content = select('#tray-content');
  const focused = tray.contains(document.activeElement) ? (document.activeElement.dataset.step || (document.activeElement.dataset.remove && '-1')) : '';
  const activeId = document.activeElement?.dataset.item || document.activeElement?.dataset.remove;
  const activeLine = activeId ? selectAll('.tray-item').findIndex(line => line.dataset.item === activeId) : -1;
  const previousTotal = select('#tray-subtotal').textContent;
  const total = subtotal();
  counter.textContent = number(countItems());
  select('#dialog-count').textContent = number(countItems());
  select('#dialog-order').setAttribute('aria-label', t('openTray')(number(countItems())));
  select('#tray-footer').hidden = bag.size === 0;
  select('#tray-total').textContent = number(countItems());
  select('#tray-subtotal').textContent = total === null ? t('confirmTotal') : money(total);
  tray.querySelector('.tray-price-note').hidden = !hasPreviewPrices();
  if (previousTotal && previousTotal !== select('#tray-subtotal').textContent) bump(select('#tray-subtotal'));
  orderBar.hidden = bag.size === 0;
  select('#bar-count').textContent = number(countItems());
  select('#bar-total').textContent = total === null ? t('confirmTotal') : money(total);
  updateWhatsAppLink();
  copyStatus.hidden = true;
  copyFallback.hidden = true;

  if (!bag.size) {
    const empty = node('div', 'empty-tray');
    const mascot = node('img');
    mascot.src = 'assets/mascot.webp';
    mascot.alt = '';
    const closeButton = node('button', 'button', t('browse'));
    closeButton.type = 'button';
    closeButton.addEventListener('click', () => {
      priorFocus = select('#menu');
      tray.close();
      history.replaceState(null, '', '#menu');
      priorFocus.scrollIntoView();
    });
    empty.append(mascot, node('p', '', t('empty')), closeButton);
    content.replaceChildren(empty);
    if (focused) closeButton.focus();
    return;
  }

  const currentItems = [...bag.entries()];
  content.replaceChildren(...currentItems.map(([id, choice]) => {
    const {item,quantity} = choice;
    const title = itemLabel(choice);
    const line = node('article', 'tray-item');
    line.dataset.item = id;
    const controls = node('div', 'quantities');
    const minus = node('button', 'icon-button', '−');
    const plus = node('button', 'icon-button', '+');
    for (const [button, step, key] of [[minus, -1, 'decrease'], [plus, 1, 'increase']]) {
      button.type = 'button';
      button.dataset.step = step;
      button.dataset.item = id;
      button.setAttribute('aria-label', t(key)(title));
    }
    plus.disabled = quantity >= 99;
    controls.append(minus, node('span', '', number(quantity)), plus);
    const unitPrice = priceOf(choice);
    const linePrice = node('bdi','tray-line-price',unitPrice === null ? t('priceOnRequest') : money(unitPrice*quantity));
    linePrice.dir = document.documentElement.dir;
    const photo = node('img','tray-photo');
    photo.src = item.photo;
    photo.alt = '';
    const info = node('div','tray-item-info');
    info.append(node('h3','',title));
    const sauces = sauceLabel(choice);
    if (sauces) info.append(node('p','tray-sauces',sauces));
    const remove = node('button', 'tray-remove');
    remove.type = 'button';
    remove.dataset.remove = id;
    remove.setAttribute('aria-label', t('remove')(title));
    remove.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
    line.append(photo,info,linePrice,controls,remove);
    return line;
  }), ...renderSuggestions(), noteField);
  noteLabel.textContent = t('noteLabel');
  noteInput.placeholder = t('notePlaceholder');
  if (focused) {
    const nextId = bag.has(activeId) ? activeId : currentItems[Math.max(0,Math.min(activeLine,currentItems.length-1))][0];
    const controls = [...content.querySelectorAll('[data-step]')].filter(button => button.dataset.item === nextId);
    const control = controls.find(button => button.dataset.step === focused && !button.disabled) || controls[0];
    (control || select('#tray-close')).focus();
  }
}

function changeQuantity(choice, step) {
  const id = choiceKey(choice);
  const previous = bag.get(id)?.quantity || 0;
  const quantity = Math.max(0, Math.min(99, previous + step));
  if (quantity === previous) return false;
  if (quantity > 0) bag.set(id, {...choice,quantity});
  else bag.delete(id);
  persist();
  renderTray();
  return true;
}

function bump(element) {
  element.classList.remove('bump');
  requestAnimationFrame(() => element.classList.add('bump'));
}

// Throws the dish from its button into the order count.
function animateTicket(button, item, target = counter, host = document.body) {
  if (target === counter && orderBar.offsetWidth) target = select('#bar-count');
  if (reducedMotion.matches) { bump(target); return; }
  const start = button.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  const dish = node('img', 'flying-dish');
  dish.src = item.photo;
  dish.alt = '';
  dish.style.left = `${start.left + start.width / 2 - 60}px`;
  dish.style.top = `${start.top + start.height / 2 - 60}px`;
  host.append(dish);
  const x = end.left + end.width / 2 - start.left - start.width / 2;
  const y = end.top + end.height / 2 - start.top - start.height / 2;
  const flight = dish.animate([
    { transform: 'scale(.3)', opacity: 0 },
    { transform: `translate(${x * .3}px, ${Math.min(y * .4, 0) - 110}px) scale(1.15) rotate(-14deg)`, opacity: 1, offset: .4 },
    { transform: `translate(${x}px, ${y}px) scale(.16) rotate(25deg)`, opacity: 1 },
  ], { duration: 680, easing: 'cubic-bezier(.3,.6,.4,1)' });
  const remove = () => { dish.remove(); bump(target); };
  flight.addEventListener('finish', remove, {once:true});
  flight.addEventListener('cancel', remove, {once:true});
}

function wink(mark) {
  if (reducedMotion.matches || mark.classList.contains('is-winking')) return;
  mark.classList.add('is-winking');
}

selectAll('.mascot-mark').forEach((mark, index) => {
  const trigger = mark.closest('a, button') || mark;
  const loop = createMotionLoop(mark, () => wink(mark), {gap:5700 + index * 400});
  trigger.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') wink(mark); });
  trigger.addEventListener('focus', () => wink(mark));
  trigger.addEventListener('click', () => wink(mark));
  const reset = event => {
    if (event.animationName !== 'mascot-nod') return;
    mark.classList.remove('is-winking');
    loop.queue();
  };
  mark.addEventListener('animationend', reset);
  mark.addEventListener('animationcancel', reset);
  loop.queue(950 + 1300 * index);
});

function syncMascotSceneToggle() {
  const toggle = select('#mascot-scene-toggle');
  toggle.textContent = t(toggle.dataset.paused === 'true' ? 'resume' : 'pause');
}
select('#mascot-scene-toggle').addEventListener('click', syncMascotSceneToggle);

select('#locale').addEventListener('click', event => {
  const button = event.target.closest('[data-language]');
  if (!button || button.dataset.language === language) return;
  select('#order-toast').hidden = true;
  language = button.dataset.language;
  persist();
  setLanguage();
});
menuGrid.addEventListener('click', event => {
  const watch = event.target.closest('[data-build]');
  if (watch) {
    openBuild(menuById.get(watch.dataset.build), watch);
    return;
  }
  // Clicking the burger photo or its name works like the Details button.
  const photo = event.target.closest('[data-open]');
  if (photo) {
    const id = photo.dataset.open;
    openBuild(menuById.get(id), select(`[data-build="${id}"]`));
    return;
  }
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const item = menuById.get(button.dataset.add);
  if (!item || !changeQuantity(makeChoice(item), 1)) return;
  showOrderToast(item);
  animateTicket(button, item);
});

let toastTimer;
function showOrderToast(item) {
  const message = t('added')(nameOf(item));
  const toast = select('#order-toast');
  select('#announcer').textContent = message;
  select('#order-toast-message').textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2800);
}

function stopBuild() {
  buildLoop.cancel();
  cancelAnimationFrame(buildFrame);
  buildPlaying = false;
}

function playBuild(from = 0) {
  if (!buildPlayer) return;
  stopBuild();
  buildPlaying = true;
  buildPause.disabled = false;
  buildPause.textContent = t('pause');
  const start = performance.now()-from;
  const tick = now => {
    buildTime = Math.min(buildPlayer.duration, now-start);
    buildPlayer.render(buildTime);
    if (buildTime < buildPlayer.duration) buildFrame = requestAnimationFrame(tick);
    else {
      buildPlaying = false;
      buildTime = 0;
      buildPause.disabled = reducedMotion.matches;
      buildPause.textContent = t(buildAuto ? 'pause' : 'resume');
      if (buildAuto) buildLoop.queue();
    }
  };
  buildFrame = requestAnimationFrame(tick);
}

function renderOptions(item) {
  const options = select('#product-options');
  const controls = [];
  if (item.sizes) {
    const sizeGroup = node('fieldset','product-option-group');
    sizeGroup.append(node('legend','',t('size')));
    const chips = node('div','size-chips');
    for (const size of item.sizes) {
      const label = node('label','size-chip');
      const input = node('input','sr-only');
      input.type = 'radio';
      input.name = 'sandwich-size';
      input.value = size;
      input.checked = size === buildSize;
      const portion = t(item.category === 'burgers' ? 'patties' : 'chickenPieces')(servings[size]);
      label.append(input,node('span','',t(size)),node('small','',portion));
      chips.append(label);
    }
    sizeGroup.append(chips);
    controls.push(sizeGroup);
  }
  if (item.sauceCount) {
    const sauces = node('fieldset','product-option-group');
    sauces.append(node('legend','',t('sauceOptional')));
    for (let index=1; index<=item.sauceCount; index++) {
      const label = node('label','sauce-option',`${t('sauce')} ${index}`);
      const field = node('select');
      field.dataset.sauce = '';
      const placeholder = node('option','',t('sauceChoice'));
      placeholder.value = '';
      field.append(placeholder);
      for (const id of HazzoraConfig.mealSauces || []) {
        const name = ingredientNames[id]?.[language];
        if (!name) continue;
        const option = node('option','',name);
        option.value = id;
        field.append(option);
      }
      label.append(field);
      sauces.append(label);
    }
    controls.push(sauces);
  }
  options.replaceChildren(...controls);
}

function currentChoice() {
  return makeChoice(buildItem,buildSize,selectAll('#product-options [data-sauce]').map(input => input.value));
}

function syncBuildDetails() {
  const item = buildItem;
  const ingredients = ingredientList(item,buildSize);
  const price = select('#product-price');
  const unitPrice = priceOf(currentChoice());
  price.textContent = item.comingSoon ? t('comingSoon') : unitPrice === null ? t('priceOnRequest') : money(unitPrice);
  price.classList.toggle('product-price--pending',unitPrice === null);
  price.dir = document.documentElement.dir;
  select('#product-preview-price').hidden = item.comingSoon || unitPrice === null || !HazzoraConfig.pricesAreExamples;
  select('#product-recipe').hidden = ingredients.length === 0;
  select('#product-recipe-title').textContent = t(item.contents ? 'mealIncludes' : 'ingredients');
  select('#product-ingredients').replaceChildren(...ingredients.map(name => node('li','',name)));
  const title = nameOf(item);
  const size = buildSize ? t(buildSize) : '';
  buildCanvas.setAttribute('aria-label',[title,size,...ingredients].filter(Boolean).join(language==='ar'?'، ':', '));
  syncQuantity();
}

function openBuild(item, trigger) {
  if (!item) return;
  buildFocus = trigger;
  buildItem = item;
  buildSize = item.sizes?.[0] || '';
  buildAuto = true;
  buildFeedback.hidden = true;
  buildQuantity = 1;
  buildDialog.classList.toggle('has-options',!!(item.sizes || item.sauceCount));
  select('#build-title').textContent = nameOf(item);
  const description = select('#product-description');
  description.textContent = item[language][1] || '';
  description.hidden = !description.textContent;
  select('.product-actions').hidden = !!item.comingSoon;
  renderOptions(item);
  syncBuildDetails();
  buildDialog.dataset.tone = item.tone;
  const stage = select('#build-stage');
  stage.dataset.en = language === 'ar' ? item.en[0].split(' / ')[0] : '';
  stage.style.setProperty('--n', stage.dataset.en.length || 1);
  buildDialog.showModal();
  buildDialog.scrollTop = 0;
  buildDialog.querySelector('.product-dialog-content').scrollTop = 0;
  loadBuild();
}

async function loadBuild() {
  const version = ++buildVersion;
  stopBuild();
  buildPlayer = undefined;
  buildCanvas.hidden = true;
  buildReplay.disabled = true;
  buildPause.disabled = true;
  buildMessage.textContent = t('loadingBuild');
  buildMessage.hidden = false;
  const item = buildItem;
  try {
    // Render offscreen until the chosen player is ready so an old selection cannot resize the live canvas.
    const surface = document.createElement('canvas');
    const player = await createDishScene(surface,item,buildSize);
    if (version !== buildVersion || !buildDialog.open) return;
    buildCanvas.width = surface.width;
    buildCanvas.height = surface.height;
    const context = buildCanvas.getContext('2d');
    buildPlayer = {...player, render(time) {
      player.render(time);
      context.clearRect(0,0,buildCanvas.width,buildCanvas.height);
      context.drawImage(surface,0,0);
    }};
    buildCanvas.hidden = false;
    buildMessage.hidden = true;
    buildReplay.disabled = false;
    buildTime = 0;
    buildPlayer.render(reducedMotion.matches || !buildAuto ? player.duration : 0);
    if (!reducedMotion.matches && buildAuto) playBuild();
    else if (buildAuto) buildLoop.queue(0);
    else {
      buildPause.disabled = false;
      buildPause.textContent = t('resume');
    }
  } catch {
    if (version === buildVersion) buildMessage.textContent = t('failedBuild');
  }
}

function createDishScene(canvas,item,size,locale=language) {
  const title = item[locale][0];
  const ink = getComputedStyle(select('.product-visual')).color;
  return item.category === 'burgers'
    ? BurgerBuild.create(canvas,item.id,title,locale,{patties:servings[size],ink})
    : MenuMotion.create(canvas,item.id,title,locale,servings[size],ink);
}

select('#product-options').addEventListener('change', event => {
  if (Object.hasOwn(event.target.dataset,'sauce')) {
    buildFeedback.hidden = true;
    syncQuantity();
    return;
  }
  if (event.target.name !== 'sandwich-size') return;
  buildSize = event.target.value;
  buildFeedback.hidden = true;
  syncBuildDetails();
  loadBuild();
});

select('#build-close').addEventListener('click', () => buildDialog.close());
buildDialog.addEventListener('close', () => {
  ++buildVersion;
  stopBuild();
  buildFocus?.focus({preventScroll:true});
});
buildReplay.addEventListener('click', () => playBuild());
buildPause.addEventListener('click', () => {
  if (buildPlaying || buildAuto) {
    buildAuto = false;
    stopBuild();
    buildPause.textContent = t('resume');
  } else {
    buildAuto = true;
    playBuild(buildTime);
  }
});
function syncQuantity() {
  const choice = buildItem ? currentChoice() : null;
  const room = 99 - (choice ? bag.get(choiceKey(choice))?.quantity || 0 : 0);
  buildQuantity = Math.max(1, Math.min(buildQuantity, Math.max(room, 1)));
  select('#qty-value').textContent = number(buildQuantity);
  select('#qty-minus').disabled = buildQuantity <= 1;
  select('#qty-plus').disabled = buildQuantity >= room;
  select('#qty-minus').setAttribute('aria-label', t('lessQty'));
  select('#qty-plus').setAttribute('aria-label', t('moreQty'));
  const price = choice === null ? null : priceOf(choice);
  select('#build-add').textContent = t('addCount')(buildQuantity, price === null ? '' : money(price * buildQuantity));
  select('#build-add').disabled = room < 1 || !!buildItem?.comingSoon;
}
select('#qty-minus').addEventListener('click', () => { buildQuantity--; syncQuantity(); });
select('#qty-plus').addEventListener('click', () => { buildQuantity++; syncQuantity(); });
select('#build-add').addEventListener('click', event => {
  const count = buildQuantity;
  if (!buildItem || buildItem.comingSoon) return;
  const choice = currentChoice();
  if (!changeQuantity(choice,count)) return;
  animateTicket(event.currentTarget, buildItem, select('#dialog-count'), buildDialog);
  buildFeedback.hidden = false;
  buildFeedback.textContent = `${t('addedCount')(count,itemLabel(choice))} ${t('inOrder')(number(countItems()))}`;
  buildQuantity = 1;
  syncQuantity();
});
select('#dialog-order').addEventListener('click', () => {
  buildDialog.close();
  priorFocus = trayToggle;
  renderTray();
  tray.showModal();
});

for (const button of [trayToggle, orderBar]) button.addEventListener('click', () => {
  priorFocus = button;
  renderTray();
  tray.showModal();
});
select('#tray-close').addEventListener('click', () => tray.close());
tray.addEventListener('close', () => priorFocus?.focus({preventScroll:true}));
tray.addEventListener('click', event => {
  if (event.target !== tray) return;
  const bounds = tray.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) tray.close();
});
select('#tray-content').addEventListener('click', event => {
  const suggestion = event.target.closest('[data-suggest]');
  if (suggestion) {
    changeQuantity(makeChoice(menuById.get(suggestion.dataset.suggest)), 1);
    (select('[data-suggest]') || whatsappLink).focus();
    return;
  }
  const button = event.target.closest('[data-step]');
  if (button) {
    const line = bag.get(button.dataset.item);
    if (line) changeQuantity(line,Number(button.dataset.step));
    return;
  }
  const remove = event.target.closest('[data-remove]');
  if (!remove || remove.dataset.busy) return;
  const id = remove.dataset.remove;
  const line = remove.closest('.tray-item');
  remove.dataset.busy = 'true';
  const done = () => {
    const choice = bag.get(id);
    if (choice) changeQuantity(choice,-choice.quantity);
  };
  if (reducedMotion.matches) { done(); return; }
  line.style.overflow = 'hidden';
  line.animate([
    {opacity:1, transform:'none', height:`${line.offsetHeight}px`},
    {opacity:0, transform:`translateX(${document.documentElement.dir === 'rtl' ? '-' : ''}24px)`, height:`${line.offsetHeight}px`, offset:.55},
    {opacity:0, height:'0px', paddingBlock:'0px'},
  ], {duration:320, easing:'cubic-bezier(.22,.8,.23,1)'}).finished.then(done, done);
});

select('#copy-order').addEventListener('click', async () => {
  const summary = orderMessage(t('summary'));
  copyStatus.hidden = false;
  try {
    await navigator.clipboard.writeText(summary);
    copyStatus.textContent = t('copied');
  } catch {
    copyStatus.textContent = t('manualCopy');
    copyFallback.value = summary;
    copyFallback.hidden = false;
    copyFallback.focus();
    copyFallback.select();
  }
});

select('#hero-open').addEventListener('click', event => openBuild(menu[0], event.currentTarget));

// On phones the header link goes straight to the menu instead of gliding through the whole opening scene.
select('.main-nav a[href="#menu"]').addEventListener('click', event => {
  if (!matchMedia('(max-width:760px)').matches || event.metaKey || event.ctrlKey) return;
  event.preventDefault();
  history.pushState(null, '', '#menu');
  select('#menu').scrollIntoView({ behavior: 'instant' });
});

// The header hides the button of the current language, so keep focus on the one still showing.
select('#locale').addEventListener('click', () => requestAnimationFrame(() => {
  select('[data-language][aria-pressed=false]').focus({ preventScroll: true });
}));

reducedMotion.addEventListener('change', event => {
  if (event.matches && buildDialog.open && buildPlayer) {
    stopBuild();
    buildPlayer.render(buildPlayer.duration);
    buildTime = 0;
    buildPause.disabled = true;
    if (buildAuto) buildLoop.queue();
  }
});
setLanguage();

// The light behind a card follows the mouse.
if (matchMedia('(hover:hover) and (pointer:fine)').matches) menuGrid.addEventListener('pointermove', event => {
  const card = event.target.closest('.dish.tone-dark');
  if (!card) return;
  const box = card.getBoundingClientRect();
  card.style.setProperty('--lx', `${((event.clientX - box.left) / box.width * 100).toFixed(1)}%`);
  card.style.setProperty('--ly', `${((event.clientY - box.top) / box.height * 100).toFixed(1)}%`);
});
