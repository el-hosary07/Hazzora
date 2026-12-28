const HazzoraConfig = {
  // International format, digits only.
  whatsappNumber: '201009858334',
  socials: {
    instagram: '',
    facebook: '',
    tiktok: '',
  },
  prices: {
    // Null prices are confirmed on WhatsApp.
    classic: {single:250, double:null},
    mush: {single:250, double:null},
    smokey: {single:250, double:null},
    nashville: {single:null, double:null},
    'honey-crunch': {single:null, double:null},
    'creamy-onion': {single:null, double:null},
    'solo-meal': null,
    'share-meal': null,
    'og-fries': null,
    'cheese-fries': null,
    'smash-fries': null,
    'chicken-fries': null,
    'v-cola': null,
  },
  pricesAreExamples: false,
  mealSauces: ['hazzora','ranch','bbq','honeyMustard','cheddarSauce','mushroomSauce','creamyOnion'],
  // Optional sticker on a burger's photo, e.g. classic: {en:'Best seller', ar:'الأكثر طلبًا'}.
  // Leave empty until the label is true.
  labels: {},
};
