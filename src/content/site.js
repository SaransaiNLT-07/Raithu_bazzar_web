/** All website wording. Greetings and farmer quotes come from "Website Content & Customer Journey". */
export const brand = { name: 'Raithu Bazar', tagline: 'The Farmer Product', line: ['Know your farmer.', 'Value every harvest.'] };

/** Full-screen photos on the home page. `focus` is the part of the photo to keep in view. */
export const slides = [
  { image: '/images/planting.webp', focus: '30% 75%', short: 'Planting', title: 'From their fields', accent: 'to your family.', body: 'Rice, pulses, grains and spices, sourced directly from the Telangana farmers who grow them.', to: '/how-we-work', action: 'See how we work', alt: 'Women transplanting paddy in a flooded field at sunrise' },
  { image: '/images/field-walk.webp', focus: '35% 45%', short: 'Growing', title: 'Every farmer', accent: 'has a story.', body: 'Meet the people who wake with the sunrise, work with the soil and wait for the harvest.', to: '/farmers', action: 'Meet our farmers', alt: 'A farmer walking through his field at sunset' },
  { image: '/images/harvest-heap.webp', focus: '45% 50%', short: 'Harvest', title: 'Every grain', accent: 'has a journey.', body: 'Explore the rice, dals, millets and spices our farmers grow.', to: '/products', action: 'See our products', alt: 'A heap of golden paddy with filled jute sacks beside green fields' },
  { image: '/images/winnowing.webp', focus: '55% 62%', short: 'Cleaning', title: 'Every pack has', accent: 'a farmer’s name.', body: 'Batch codes trace each pack back to the village and the harvest it came from.', to: '/how-we-work', action: 'Follow the journey', alt: 'A farmer pouring harvested grain from a basket outside his home' },
  { image: '/images/farmer-woman.webp', focus: '45% 30%', short: 'Farmers', title: 'Know your farmer.', accent: 'Value every harvest.', body: 'Raithu Bazar keeps the farmer’s name on the food they grow.', to: '/what-we-do', action: 'See what we do', alt: 'A smiling farmer in a red and cream sari holding a sheaf of grain' },
];

export const reveal = { title: 'From paddy to rice', text: 'Drag across the photo to see what cleaning and milling does.', before: 'Harvested paddy', after: 'Clean rice', label: 'Show more paddy or more rice' };

export const what = {
  title: 'We bring the farmer’s harvest to your home, with the farmer’s name still on it.',
  text: 'Raithu Bazar works with farmers and farmer groups across Telangana. We collect their harvest, have it cleaned and milled near the village, check it, and pack it so you always know who grew it.',
  images: ['winnowing', 'millet', 'seedlings'],
  range: 'Different foods, one simple promise',
  sides: {
    families: {
      tab: 'For families', image: '/images/grain.webp', alt: 'A brass bowl of white rice beside fresh paddy',
      title: 'You know where your food begins',
      points: [
        ['A name, not just a label', 'See the farmer or farmer group behind each product, and the village they live in.'],
        ['A journey you can follow', 'Each batch keeps its crop, variety, season, milling and packing details.'],
        ['Food from close by', 'Our products come from Telangana villages, from Kodad to Utnoor.'],
      ],
    },
    farmers: {
      tab: 'For farmers', image: '/images/farmer-woman.webp', alt: 'A farmer in a red and cream sari holding a sheaf of paddy',
      title: 'Your harvest keeps your name',
      points: [
        ['Your story, with your permission', 'We publish a farmer’s name, photo and story only when they agree to it.'],
        ['Your harvest, kept separate', 'What we collect from you is recorded as its own lot, by crop, variety and season.'],
        ['Individuals and groups', 'We work with single farmers, farming families and village collectives.'],
      ],
    },
  },
};

export const how = {
  title: 'How a harvest reaches your kitchen',
  images: ['planting', 'paddy', 'grain'],
  text: 'Before food reaches your kitchen, it travels through many hardworking hands. Here is each step of that journey.',
  steps: [
    { icon: 'people', short: 'Meet the farmer', title: 'We start with the farmer', text: 'First we get to know who is growing the food: their village, their land and what they grow. If they agree, their name, photo and story appear here for you to read.', image: '/images/farmer-man.webp', alt: 'A smiling farmer with a cotton towel on his shoulder, standing in his field' },
    { icon: 'leaf', short: 'Grow', title: 'The crop takes its time', text: 'Each season we note which crop and variety every farmer is growing. Then the soil, the water and the farmer do their work.', image: '/images/planting.webp', alt: 'Women transplanting paddy seedlings by hand at sunrise' },
    { icon: 'sunny', short: 'Harvest', title: 'We collect the harvest', text: 'Every farmer’s harvest is recorded as its own lot, with the crop, variety and season. This is how we keep track of who grew what.', image: '/images/harvest-heap.webp', alt: 'A heap of golden harvested paddy with filled jute sacks behind it' },
    { icon: 'settings', short: 'Clean and mill', title: 'Cleaned and milled near the village', text: 'The grain is cleaned, de-stoned and milled at a partner mill close to where it was grown.', image: '/images/winnowing.webp', alt: 'Grain being poured from a woven basket to clean it' },
    { icon: 'shield', short: 'Check', title: 'Checked before it moves on', text: 'We inspect each batch for things like moisture and foreign matter. A batch that does not pass is not released.', image: '/images/grain.webp', alt: 'Close view of clean white rice in a brass bowl' },
    { icon: 'cube', short: 'Pack', title: 'Packed with a name on it', text: 'The batch is packed at the Raithu Bazar shed with a code that links back to the farmer, the village and the harvest.', image: '/images/sacks.webp', alt: 'Jute sacks filled with grain, standing in the sun' },
  ],
  trace: { title: 'Follow one product home', text: 'Pick a product and see the path it took.' },
};

export const farmers = {
  title: 'Meet the hands behind your food',
  images: ['field-walk', 'farmer-woman', 'hands'],
  text: 'Every farmer has a story. We wake up with the sunrise, work with the soil and wait for the joy of harvest.',
  /** Farmers shown on the home page, in this order (backend slugs). Others fill in if one is missing. */
  spotlight: ['ramulu-garu-kodad', 'lakshmi-devi-miryalaguda', 'sangam-farmers-group-zaheerabad', 'padma-sons-nakrekal', 'adilabad-tribal-farmers-collective-utnoor'],
};

export const products = {
  title: 'What our farmers grow',
  images: ['turmeric', 'millet', 'toor'],
  text: 'Every grain has a story. Explore the harvest and see who grew it.',
  /** Farmer's message per category (backend slug). */
  category: {
    rice: 'Let’s find your everyday favourite!',
    pulses: 'Good food begins with good choices!',
    grains: 'Traditional grains, wonderful possibilities!',
    spices: 'A little flavour from our farms!',
    organic: 'Explore products grown with care!',
  },
};

export const gallery = { title: 'A season in pictures' };

/** Photos in public/images, used in the photo row and the photo wall. */
export const photos = [
  { key: 'planting', caption: 'Transplanting paddy at sunrise', width: 864, height: 1536, shape: 'tall' },
  { key: 'seedlings', caption: 'Young paddy, planted by hand', width: 500, height: 500 },
  { key: 'farmer-woman', caption: 'The first sheaves of the harvest', width: 1024, height: 1024 },
  { key: 'field-walk', caption: 'Walking the field at the end of the day', width: 864, height: 1336, shape: 'tall' },
  { key: 'harvest-heap', caption: 'Fresh paddy, ready to be bagged', width: 1536, height: 1024, shape: 'wide' },
  { key: 'turmeric', caption: 'Turmeric, whole and ground', width: 1024, height: 1024 },
  { key: 'hands', caption: 'Pouring grain from a woven basket', width: 510, height: 510 },
  { key: 'winnowing', caption: 'A harvest day in the village yard', width: 864, height: 1536, shape: 'tall' },
  { key: 'millet', caption: 'Foxtail millet, on the stalk and cleaned', width: 1024, height: 1024 },
  { key: 'moong', caption: 'Whole green gram', width: 1024, height: 1024 },
  { key: 'toor', caption: 'Split dal in a wooden bowl', width: 1024, height: 1024 },
  { key: 'paddy', caption: 'Paddy grains up close', width: 624, height: 624 },
];
