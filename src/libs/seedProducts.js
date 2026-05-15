import { getProducts, saveProduct } from './productStore';

const SEED_PRODUCTS = [
  {
    name: 'Premium Teak Wood Dining Table Set',
    category: 'Furniture',
    description: 'Handcrafted solid teak wood dining table with 6 chairs. Premium finish with scratch-resistant coating. Suitable for homes, hotels, and restaurants.',
    price: '45000',
    moq: '5',
    images: ['https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400&h=300&fit=crop'],
    specs: { Material: 'Teak Wood', Finish: 'Matte Polish', Dimensions: '180x90x75 cm', 'Weight Capacity': '200 kg', Foldable: 'No', Color: 'Natural Brown' },
    translations: {
      hi: { name: 'प्रीमियम सागौन की लकड़ी डाइनिंग टेबल सेट', description: 'हाथ से बना सागौन की ठोस लकड़ी डाइनिंग टेबल 6 कुर्सियों के साथ।' },
      ta: { name: 'பிரீமியம் தேக்கு மரம் சாப்பாட்டு மேசை', description: 'கைவினைஞர்களால் தயாரிக்கப்பட்ட தேக்கு மர சாப்பாட்டு மேசை' },
    },
  },
  {
    name: 'Fe-500D TMT Steel Bars 12mm',
    category: 'Steel & Metal',
    description: 'ISI marked Fe-500D grade TMT steel bars. Earthquake resistant with superior rib pattern. Ideal for residential and commercial construction.',
    price: '65000',
    moq: '100',
    images: ['https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&h=300&fit=crop'],
    specs: { Grade: 'Fe-500D', Diameter: '12mm', Length: '12m', 'Tensile Strength': '545 N/mm²', Standard: 'IS 1786:2008' },
    translations: {
      hi: { name: 'Fe-500D टीएमटी स्टील बार 12mm', description: 'ISI मार्क Fe-500D ग्रेड TMT स्टील बार। भूकंप प्रतिरोधी।' },
    },
  },
  {
    name: 'Pure Cotton Block Print Fabric',
    category: 'Textiles & Fabrics',
    description: '100% pure cotton fabric with traditional Rajasthani block print. Available in multiple colors and patterns. Ideal for garments and home decor.',
    price: '350',
    moq: '50',
    images: ['https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400&h=300&fit=crop'],
    specs: { 'Fabric Type': 'Cotton', GSM: '120', Width: '44 inches', 'Color Fastness': 'Grade 4', 'Weave Pattern': 'Plain', Composition: '100% Cotton' },
    translations: {
      hi: { name: 'शुद्ध कॉटन ब्लॉक प्रिंट कपड़ा', description: '100% शुद्ध कॉटन कपड़ा पारंपरिक राजस्थानी ब्लॉक प्रिंट के साथ।' },
      ta: { name: 'தூய பருத்தி தொகுதி அச்சு துணி', description: '100% தூய பருத்தி துணி' },
    },
  },
];

export function seedIfEmpty() {
  const existing = getProducts();
  if (existing.length === 0) {
    SEED_PRODUCTS.forEach(p => saveProduct(p));
  }
}