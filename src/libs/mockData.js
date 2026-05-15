// Supported languages
export const LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
];

// Categories with specifications
export const CATEGORIES = {
  'Furniture': {
    icon: '🪑',
    specs: ['Material', 'Finish', 'Dimensions', 'Weight Capacity', 'Foldable', 'Color', 'Assembly Required'],
  },
  'Steel & Metal': {
    icon: '🔩',
    specs: ['Grade', 'Diameter', 'Length', 'Tensile Strength', 'Coating', 'Standard', 'Weight per unit'],
  },
  'Textiles & Fabrics': {
    icon: '🧵',
    specs: ['Fabric Type', 'GSM', 'Width', 'Color Fastness', 'Weave Pattern', 'Composition', 'Washable'],
  },
  'Electronics': {
    icon: '💡',
    specs: ['Voltage', 'Wattage', 'Warranty', 'Certification', 'Input Type', 'Efficiency Rating'],
  },
  'Chemicals': {
    icon: '🧪',
    specs: ['Purity', 'Form', 'Packaging', 'Shelf Life', 'CAS Number', 'Hazard Class'],
  },
  'Machinery': {
    icon: '⚙️',
    specs: ['Power', 'Capacity', 'Speed', 'Motor Type', 'Automation', 'Warranty Period'],
  },
  'Packaging': {
    icon: '📦',
    specs: ['Material', 'Size', 'Thickness', 'Printing', 'Closure Type', 'MOQ'],
  },
  'Agriculture': {
    icon: '🌾',
    specs: ['Type', 'Origin', 'Grade', 'Moisture Content', 'Shelf Life', 'Certification'],
  },
};

// Mock translation dictionary
export const MOCK_TRANSLATIONS = {
  hi: {
    'लकड़ी की कुर्सी': 'Wooden Chair',
    'स्टील की छड़': 'Steel Rod',
    'कपड़ा': 'Fabric',
    'मशीन': 'Machine',
    'कुर्सी': 'Chair',
    'मेज': 'Table',
    'लकड़ी': 'Wood',
    'स्टील': 'Steel',
    'प्लास्टिक': 'Plastic',
    'कीमत': 'Price',
    'उच्च गुणवत्ता': 'High Quality',
    'टिकाऊ': 'Durable',
    'मजबूत': 'Strong',
    'सस्ता': 'Affordable',
    'नया': 'New',
    'बिक्री': 'Sale',
  },
  ta: {
    'மர நாற்காலி': 'Wooden Chair',
    'எஃகு கம்பி': 'Steel Rod',
    'துணி': 'Fabric',
    'இயந்திரம்': 'Machine',
  },
  te: {
    'చెక్క కుర్చీ': 'Wooden Chair',
    'ఉక్కు రాడ్': 'Steel Rod',
  },
  bn: {
    'কাঠের চেয়ার': 'Wooden Chair',
    'ইস্পাত রড': 'Steel Rod',
  },
};

// Mock profanity list
export const PROFANITY_LIST = [
  'spam', 'fake', 'scam', 'fraud', 'cheat', 'cheap copy', 'duplicate', 
  'buy now!!', 'guaranteed!!!', 'free free free', '100% original', 'best price ever',
  'call now', 'limited offer', 'hurry up',
];

// Professional alternatives
export const PROFESSIONAL_ALTERNATIVES = {
  'cheap': 'cost-effective',
  'best price ever': 'competitively priced',
  'buy now!!': 'Available for purchase',
  'guaranteed!!!': 'Quality assured',
  'free free free': 'Complimentary',
  '100% original': 'Authentic product',
  'hurry up': 'Limited availability',
};

// Mock AI extraction results for images
export const MOCK_IMAGE_EXTRACTIONS = [
  {
    title: 'Premium Teak Wood Dining Chair',
    category: 'Furniture',
    description: 'Handcrafted solid teak wood dining chair with ergonomic backrest and cushioned seat. Perfect for home and restaurant use.',
    specs: { Material: 'Teak Wood', Finish: 'Natural Polish', Dimensions: '45x45x90 cm', 'Weight Capacity': '120 kg', Foldable: 'No', Color: 'Natural Brown' },
  },
  {
    title: 'Industrial Grade TMT Steel Bars',
    category: 'Steel & Metal',
    description: 'Fe-500D grade TMT steel bars for construction. Earthquake resistant with superior rib pattern for better bonding.',
    specs: { Grade: 'Fe-500D', Diameter: '12mm', Length: '12m', 'Tensile Strength': '545 N/mm²', Coating: 'None', Standard: 'IS 1786:2008' },
  },
  {
    title: 'Pure Cotton Printed Fabric Roll',
    category: 'Textiles & Fabrics',
    description: '100% pure cotton fabric with vibrant block print patterns. Ideal for garments, home furnishing, and craft work.',
    specs: { 'Fabric Type': 'Cotton', GSM: '120', Width: '44 inches', 'Color Fastness': 'Grade 4', 'Weave Pattern': 'Plain', Composition: '100% Cotton' },
  },
];

// Mock AI description templates
export const AI_DESCRIPTION_TEMPLATES = {
  short: (name) => `Premium quality ${name} manufactured with precision and care. Ideal for industrial and commercial applications.`,
  detailed: (name, category) => `Introducing our top-grade ${name}, designed for ${category.toLowerCase()} applications. Manufactured using state-of-the-art technology and premium raw materials, this product meets the highest industry standards. Our ${name} undergoes rigorous quality testing to ensure consistent performance and durability. Suitable for both small-scale and large-scale operations, this product offers excellent value for money with reliable performance.`,
  highlights: (name) => [
    `Premium grade ${name} with superior quality`,
    'Manufactured under strict quality control',
    'Meets all relevant industry standards',
    'Competitive pricing with bulk discounts',
    'Pan-India delivery available',
    'Customization options available on request',
  ],
  applications: (category) => {
    const apps = {
      'Furniture': ['Homes', 'Offices', 'Hotels', 'Restaurants', 'Hospitals', 'Schools'],
      'Steel & Metal': ['Construction', 'Infrastructure', 'Manufacturing', 'Bridges', 'Flyovers'],
      'Textiles & Fabrics': ['Garments', 'Home Furnishing', 'Industrial Use', 'Exports'],
      'Electronics': ['Commercial', 'Residential', 'Industrial', 'Infrastructure'],
      'Chemicals': ['Industrial', 'Laboratory', 'Manufacturing', 'Research'],
      'Machinery': ['Manufacturing', 'Agriculture', 'Construction', 'Mining'],
      'Packaging': ['Food & Beverage', 'Pharmaceuticals', 'E-commerce', 'Industrial'],
      'Agriculture': ['Food Processing', 'Export', 'Retail', 'Wholesale'],
    };
    return apps[category] || ['Industrial', 'Commercial', 'Residential'];
  },
};