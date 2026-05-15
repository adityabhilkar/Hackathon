import { MOCK_TRANSLATIONS, MOCK_IMAGE_EXTRACTIONS, AI_DESCRIPTION_TEMPLATES, PROFANITY_LIST, PROFESSIONAL_ALTERNATIVES } from './mockData';

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock Translation Service
export async function translateText(text, fromLang, toLang) {
  await delay(400 + Math.random() * 600);
  
  if (!text.trim()) return '';
  
  // Check dictionary first
  if (fromLang !== 'en' && toLang === 'en') {
    const dict = MOCK_TRANSLATIONS[fromLang] || {};
    if (dict[text]) return dict[text];
    // Return a mock "translated" version
    return `[Translated] ${text}`;
  }
  
  if (fromLang === 'en' && toLang !== 'en') {
    // Find reverse translation
    const dict = MOCK_TRANSLATIONS[toLang] || {};
    const reverse = Object.entries(dict).find(([, v]) => v.toLowerCase() === text.toLowerCase());
    if (reverse) return reverse[0];
    return `[${toLang}] ${text}`;
  }
  
  return text;
}

// Mock Image Extraction Service
export async function extractFromImage(file) {
  await delay(2000 + Math.random() * 1500);
  const idx = Math.floor(Math.random() * MOCK_IMAGE_EXTRACTIONS.length);
  return MOCK_IMAGE_EXTRACTIONS[idx];
}

// Mock AI Description Generator
export async function generateDescription(productName, category) {
  await delay(1000 + Math.random() * 1000);
  return {
    short: AI_DESCRIPTION_TEMPLATES.short(productName),
    detailed: AI_DESCRIPTION_TEMPLATES.detailed(productName, category),
    highlights: AI_DESCRIPTION_TEMPLATES.highlights(productName),
    applications: AI_DESCRIPTION_TEMPLATES.applications(category),
  };
}

// Profanity & Spam Detection
export function detectProfanity(text) {
  const lower = text.toLowerCase();
  const found = [];
  
  for (const word of PROFANITY_LIST) {
    if (lower.includes(word.toLowerCase())) {
      found.push({
        word,
        alternative: PROFESSIONAL_ALTERNATIVES[word] || 'Consider using professional language',
      });
    }
  }
  
  // Check for excessive punctuation
  if (/[!]{3,}/.test(text)) {
    found.push({ word: 'Excessive punctuation (!!!)', alternative: 'Use standard punctuation' });
  }
  
  // Check for ALL CAPS
  if (text.length > 10 && text === text.toUpperCase()) {
    found.push({ word: 'ALL CAPS text', alternative: 'Use standard capitalization' });
  }
  
  // Check repeated words
  const words = lower.split(/\s+/);
  const counts = {};
  words.forEach(w => { counts[w] = (counts[w] || 0) + 1; });
  Object.entries(counts).forEach(([w, c]) => {
    if (c > 3 && w.length > 2) {
      found.push({ word: `Repeated word: "${w}" (${c}x)`, alternative: 'Avoid keyword stuffing' });
    }
  });
  
  return found;
}

// Calculate Listing Quality Score
export function calculateQualityScore(product) {
  let score = 0;
  const breakdown = {};
  
  // Completeness (40 points)
  let completeness = 0;
  if (product.name?.trim()) completeness += 8;
  if (product.category) completeness += 6;
  if (product.description?.trim()) completeness += 8;
  if (product.price) completeness += 5;
  if (product.moq) completeness += 3;
  if (product.images?.length > 0) completeness += 5;
  if (Object.values(product.specs || {}).filter(Boolean).length > 0) completeness += 5;
  breakdown.completeness = Math.min(completeness, 40);
  score += breakdown.completeness;
  
  // Translation Quality (20 points)
  let translation = 0;
  const translatedLangs = Object.keys(product.translations || {}).length;
  translation = Math.min(translatedLangs * 5, 20);
  breakdown.translation = translation;
  score += translation;
  
  // SEO Quality (20 points)
  let seo = 0;
  if (product.name?.length > 10) seo += 5;
  if (product.name?.length > 25) seo += 3;
  if (product.description?.length > 50) seo += 5;
  if (product.description?.length > 150) seo += 4;
  if (!detectProfanity(product.name || '').length && !detectProfanity(product.description || '').length) seo += 3;
  breakdown.seo = Math.min(seo, 20);
  score += breakdown.seo;
  
  // Image Quality (10 points)
  let imageScore = 0;
  if (product.images?.length >= 1) imageScore += 4;
  if (product.images?.length >= 3) imageScore += 3;
  if (product.images?.length >= 5) imageScore += 3;
  breakdown.image = Math.min(imageScore, 10);
  score += breakdown.image;
  
  // Trust Score (10 points)
  let trust = 0;
  if (product.name && !detectProfanity(product.name).length) trust += 3;
  if (product.description && product.description.length > 100) trust += 3;
  if (product.price > 0) trust += 2;
  if (product.images?.length > 0) trust += 2;
  breakdown.trust = Math.min(trust, 10);
  score += breakdown.trust;
  
  return { score: Math.min(score, 100), breakdown };
}