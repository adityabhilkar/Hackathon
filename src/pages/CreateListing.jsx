import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Package, Save, ArrowLeft, Mic, Languages, ImageIcon,
  Sparkles, ChevronDown, IndianRupee, Hash
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { toast } from 'sonner';

import { CATEGORIES } from '@/lib/mockData';
import { detectProfanity } from '@/lib/aiServices';
import { saveProduct, getProductById } from '@/lib/productStore';

import LanguageSelector from '@/components/listing/LanguageSelector';
import VoiceRecorder from '@/components/listing/VoiceRecorder';
import ImageExtractor from '@/components/listing/ImageExtractor';
import TranslationPanel from '@/components/listing/TranslationPanel';
import DescriptionGenerator from '@/components/listing/DescriptionGenerator';
import ProfanityChecker from '@/components/listing/ProfanityChecker';
import DynamicSpecs from '@/components/listing/DynamicSpecs';
import QualityScore from '@/components/listing/QualityScore';
import ProductPreview from '@/components/listing/ProductPreview';

export default function CreateListing() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');

  const [activeTab, setActiveTab] = useState('details');
  const [inputLang, setInputLang] = useState('en');
  const [saving, setSaving] = useState(false);

  const existingProduct = editId ? getProductById(editId) : null;

  const [product, setProduct] = useState(existingProduct || {
    name: '',
    category: '',
    description: '',
    price: '',
    moq: '',
    images: [],
    specs: {},
    translations: {},
  });

  const updateField = useCallback((field, value) => {
    setProduct(prev => ({ ...prev, [field]: value }));
  }, []);

  const nameWarnings = useMemo(() => detectProfanity(product.name || ''), [product.name]);
  const descWarnings = useMemo(() => detectProfanity(product.description || ''), [product.description]);

  const handleVoiceTranscript = (text) => {
    if (!product.name) {
      updateField('name', text);
      toast.success('Product name auto-filled from voice!');
    } else {
      updateField('description', (product.description ? product.description + ' ' : '') + text);
      toast.success('Description updated from voice!');
    }
  };

  const handleImageExtracted = (data) => {
    setProduct(prev => ({
      ...prev,
      name: data.title || prev.name,
      category: data.category || prev.category,
      description: data.description || prev.description,
      specs: { ...prev.specs, ...data.specs },
      images: [...(prev.images || []), ...(data.images || [])],
    }));
    toast.success('Product details extracted from image!');
  };

  const handleAIApply = ({ field, value }) => {
    updateField(field, value);
    toast.success(`AI content applied to ${field}!`);
  };

  const handleTranslation = ({ text, lang }) => {
    setProduct(prev => ({
      ...prev,
      translations: {
        ...prev.translations,
        [lang]: {
          ...prev.translations?.[lang],
          name: text,
        },
      },
    }));
  };

  const handleSave = async () => {
    if (!product.name?.trim()) {
      toast.error('Please enter a product name');
      return;
    }
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    saveProduct(product);
    setSaving(false);
    toast.success('Product saved successfully!');
    navigate('/catalog');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigate('/catalog')}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center">
                <Package className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-sm font-bold leading-tight">{editId ? 'Edit' : 'Create'} Product Listing</h1>
                <p className="text-[10px] text-muted-foreground">AI-Powered Multilingual Listing</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSelector selected={inputLang} onChange={setInputLang} />
            <Button
              onClick={handleSave}
              disabled={saving}
              className="bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90 shadow-lg shadow-primary/20 gap-2 h-9"
            >
              <Save className="w-4 h-4" />
              <span className="hidden sm:inline">{saving ? 'Saving...' : 'Save Listing'}</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-5">
            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="w-full grid grid-cols-4 h-10 bg-muted/50">
                <TabsTrigger value="details" className="text-xs gap-1.5">
                  <Package className="w-3.5 h-3.5" /> Details
                </TabsTrigger>
                <TabsTrigger value="voice" className="text-xs gap-1.5">
                  <Mic className="w-3.5 h-3.5" /> Voice
                </TabsTrigger>
                <TabsTrigger value="images" className="text-xs gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5" /> Images
                </TabsTrigger>
                <TabsTrigger value="translate" className="text-xs gap-1.5">
                  <Languages className="w-3.5 h-3.5" /> Translate
                </TabsTrigger>
              </TabsList>

              {/* Product Details Tab */}
              <TabsContent value="details" className="mt-4 space-y-5">
                <FormCard title="Basic Information">
                  <div className="space-y-4">
                    {/* Product Name */}
                    <div className="space-y-1.5">
                      <Label className="text-sm font-medium">Product Name *</Label>
                      <Input
                        value={product.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="e.g., Premium Teak Wood Dining Table"
                        className="h-11 text-sm"
                      />
                      <ProfanityChecker warnings={nameWarnings} />
                    </div>

                    {/* Category */}
                    <div className="space-y-1.5">
                      <Label className="text-sm font-medium">Category *</Label>
                      <Select value={product.category} onValueChange={(v) => updateField('category', v)}>
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(CATEGORIES).map(([name, data]) => (
                            <SelectItem key={name} value={name}>
                              {data.icon} {name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Description */}
                    <div className="space-y-1.5">
                      <Label className="text-sm font-medium">Description</Label>
                      <Textarea
                        value={product.description}
                        onChange={(e) => updateField('description', e.target.value)}
                        placeholder="Describe your product in detail..."
                        className="min-h-[120px] text-sm"
                      />
                      <ProfanityChecker warnings={descWarnings} />
                      <DescriptionGenerator
                        productName={product.name}
                        category={product.category}
                        onApply={handleAIApply}
                      />
                    </div>
                  </div>
                </FormCard>

                {/* Pricing */}
                <FormCard title="Pricing & MOQ">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-sm font-medium">Price (₹)</Label>
                      <div className="relative">
                        <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          type="number"
                          value={product.price}
                          onChange={(e) => updateField('price', e.target.value)}
                          placeholder="0.00"
                          className="h-11 pl-9 text-sm"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm font-medium">Min Order Qty</Label>
                      <div className="relative">
                        <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          type="number"
                          value={product.moq}
                          onChange={(e) => updateField('moq', e.target.value)}
                          placeholder="1"
                          className="h-11 pl-9 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </FormCard>

                {/* Dynamic Specs */}
                {product.category && (
                  <FormCard title="Specifications">
                    <DynamicSpecs
                      category={product.category}
                      specs={product.specs}
                      onChange={(specs) => updateField('specs', specs)}
                    />
                  </FormCard>
                )}
              </TabsContent>

              {/* Voice Tab */}
              <TabsContent value="voice" className="mt-4">
                <FormCard title="Voice-to-Listing" subtitle="Speak in any language to create your listing">
                  <VoiceRecorder language={inputLang} onTranscript={handleVoiceTranscript} />
                </FormCard>
              </TabsContent>

              {/* Images Tab */}
              <TabsContent value="images" className="mt-4">
                <FormCard title="Product Images" subtitle="Upload images and AI will extract product details">
                  <ImageExtractor onExtracted={handleImageExtracted} />
                </FormCard>
              </TabsContent>

              {/* Translation Tab */}
              <TabsContent value="translate" className="mt-4 space-y-4">
                <FormCard title="Translate Product Name">
                  <TranslationPanel
                    initialText={product.name}
                    sourceLang={inputLang}
                    onTranslation={handleTranslation}
                  />
                </FormCard>
                <FormCard title="Translate Description">
                  <TranslationPanel
                    initialText={product.description}
                    sourceLang={inputLang}
                    onTranslation={(data) => {
                      setProduct(prev => ({
                        ...prev,
                        translations: {
                          ...prev.translations,
                          [data.lang]: {
                            ...prev.translations?.[data.lang],
                            description: data.text,
                          },
                        },
                      }));
                    }}
                  />
                </FormCard>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <QualityScore product={product} />
            <ProductPreview product={product} />
          </div>
        </div>
      </main>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 lg:hidden bg-background/80 backdrop-blur-xl border-t border-border/60 p-3">
        <Button
          onClick={handleSave}
          disabled={saving}
          className="w-full bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90 shadow-lg shadow-primary/20 gap-2 h-12 text-base font-semibold"
        >
          <Save className="w-5 h-5" />
          {saving ? 'Saving...' : 'Save Product Listing'}
        </Button>
      </div>
    </div>
  );
}

function FormCard({ title, subtitle, children }) {
  return (
    <div className="bg-card border border-border/60 rounded-xl p-5 space-y-4 shadow-sm">
      <div>
        <h2 className="text-sm font-bold">{title}</h2>
        {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}