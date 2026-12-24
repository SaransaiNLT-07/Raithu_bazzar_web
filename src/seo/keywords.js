/**
 * SEO keywords, one group per page. The first is the page's main phrase; the rest support its
 * title, description, headings and image text. See SEO-KEYWORDS.md.
 */
export const keywords = {
  home: [
    'farm products from Telangana farmers', 'Raithu Bazar', 'The Farmer Product', 'farm to home Hyderabad', 'direct from farmers Telangana',
    'know your farmer', 'rice dals millets spices from farmers', 'Telangana farmers products',
  ],
  what: ['farm to home Telangana', 'farmer brand Telangana', 'food direct from farmers', 'farmer groups Telangana', 'support Telangana farmers', 'traceable food Hyderabad'],
  how: ['how food goes from farm to kitchen', 'farm to kitchen process', 'traceable rice', 'rice milling process', 'batch traceability food', 'farm to home process'],
  farmers: [
    'Telangana farmers', 'know your farmer', 'farmer stories Telangana', 'paddy farmers Suryapet', 'millet farmers Adilabad',
    'turmeric farmers Nizamabad', 'chilli farmers Warangal', 'farmer groups Telangana',
  ],
  products: ['farm products Telangana', 'rice dals millets spices from farmers', 'farmer products', 'Telangana rice varieties', 'traditional grains Telangana'],
  category: {
    rice: ['rice from Telangana farmers', 'Sona Masoori rice', 'BPT 5204 rice', 'Telangana Sona rice', 'RNR 15048 rice', 'Sona Masoori brown rice', 'steam rice', 'raw rice', 'parboiled rice'],
    pulses: ['dals from Telangana farmers', 'unpolished toor dal', 'moong dal', 'chana dal', 'whole urad', 'kandi pappu', 'pesara pappu'],
    grains: ['millets from Telangana farmers', 'little millet', 'foxtail millet', 'ragi flour', 'white jowar', 'korralu', 'samalu', 'jonnalu'],
    spices: ['spices from Telangana farmers', 'Armoor turmeric powder', 'Nizamabad turmeric', 'Teja chilli powder', 'coriander powder', 'seedless tamarind'],
    organic: ['natural farm products Telangana', 'grown with care'],
  },
};

/** Keywords for one product, built from its own facts. */
export const productKeywords = (p) => [...new Set([
  p.name, p.variety && `${p.variety} ${p.category.name.toLowerCase()}`, p.farmer && `${p.name} from ${p.farmer.district}`,
  p.farmer && `${p.name} farmer`, `${p.category.name.toLowerCase()} from Telangana farmers`,
].filter(Boolean))];

export const farmerKeywords = (f) => [
  `${f.display_name} ${f.village}`, `farmers in ${f.district}`, ...f.crops.map((c) => `${c} farmer ${f.district}`), 'Telangana farmers',
];
