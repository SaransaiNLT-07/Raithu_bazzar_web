/**
 * SEO keywords, one group per page. The first keyword is the page's main phrase and is used in its
 * <title>; the rest support its description, headings and image text. See SEO-KEYWORDS.md.
 */
export const keywords = {
  home: [
    'farm direct groceries Hyderabad', 'Raithu Bazar', 'buy rice online Hyderabad', 'farmer products online',
    'farm to home delivery Hyderabad', 'buy directly from farmers', 'Telangana farmers products',
    'dals and millets online', 'know your farmer',
  ],
  farmers: [
    'Telangana farmers', 'buy directly from farmers', 'know your farmer', 'farmer stories Telangana',
    'paddy farmers Suryapet', 'millet farmers Adilabad', 'turmeric farmers Nizamabad', 'farm to home',
  ],
  products: [
    'farm products online', 'buy farm products online Hyderabad', 'rice dal millets spices online',
    'groceries direct from farmers', 'farmer products online',
  ],
  category: {
    rice: [
      'buy rice online Hyderabad', 'Sona Masoori rice', 'BPT 5204 rice', 'Telangana Sona rice', 'RNR 15048 rice',
      'Sona Masoori brown rice', 'raw rice 5 kg', 'steam rice 25 kg', 'rice direct from farmers',
    ],
    pulses: [
      'buy dal online Hyderabad', 'unpolished toor dal', 'moong dal', 'chana dal', 'whole urad',
      'pulses direct from farmers', 'kandi pappu', 'pesara pappu',
    ],
    grains: [
      'buy millets online Hyderabad', 'little millet', 'foxtail millet', 'ragi flour', 'white jowar',
      'korralu', 'samalu', 'jonnalu', 'millets from Telangana farmers',
    ],
    spices: [
      'buy spices online Hyderabad', 'Armoor turmeric powder', 'Teja chilli powder', 'coriander powder',
      'seedless tamarind', 'Nizamabad turmeric', 'farm spices online',
    ],
    organic: ['natural farm products online', 'buy natural groceries Hyderabad', 'grown with care'],
  },
};

/** Keywords for one product, built from its own facts. */
export const productKeywords = (p) => [...new Set([
  p.name, `buy ${p.name} online`, `${p.name} price`, p.variety && `${p.variety} ${p.category.name.toLowerCase()}`,
  ...p.variants.map((v) => `${p.name} ${v.pack_size}`),
  p.farmer && `${p.name} from ${p.farmer.district}`,
].filter(Boolean))];

export const farmerKeywords = (f) => [
  `${f.display_name} ${f.village}`, `farmers in ${f.district}`, ...f.crops.map((c) => `${c} farmer ${f.district}`), 'Telangana farmers',
];
