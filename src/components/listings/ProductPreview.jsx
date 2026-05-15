import React, { useState } from 'react';
import { Eye, Star, Shield, MapPin, Phone, MessageCircle, ChevronRight } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LANGUAGES } from '@/lib/mockData';

export default function ProductPreview({ product }) {
  const previewLangs = ['en', 'hi', 'ta'];
  
  const getTranslatedField = (field, lang) => {
    if (lang === 'en') return product[field] || '';
    return product.translations?.[lang]?.[field] || `[${lang}] ${product[field] || ''}`;
  };

  const defaultImage = 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop';

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Eye className="w-4 h-4 text-primary" />
        Buyer Preview
      </div>

      <Tabs defaultValue="en" className="w-full">
        <TabsList className="w-full grid grid-cols-3 h-9">
          {previewLangs.map(lang => {
            const info = LANGUAGES.find(l => l.code === lang);
            return (
              <TabsTrigger key={lang} value={lang} className="text-xs gap-1">
                {info?.flag} {info?.nativeName}
              </TabsTrigger>
            );
          })}
        </TabsList>

        {previewLangs.map(lang => (
          <TabsContent key={lang} value={lang} className="mt-3">
            <div className="border border-border rounded-xl overflow-hidden bg-white">
              {/* Image */}
              <div className="relative h-48 bg-muted">
                {product.images?.[0] ? (
                  <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                ) : (
                  <img src={defaultImage} alt="" className="w-full h-full object-cover opacity-40" />
                )}
                <div className="absolute top-2 left-2 flex gap-1.5">
                  <Badge className="bg-green-600 text-white text-[10px]">Verified</Badge>
                  <Badge className="bg-primary text-white text-[10px]">AI Optimized</Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">
                <h3 className="font-bold text-base leading-tight">
                  {getTranslatedField('name', lang) || 'Product Name'}
                </h3>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4].map(i => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
                    <Star className="w-3 h-3 text-muted-foreground" />
                  </div>
                  <span>4.2 (128 reviews)</span>
                </div>

                {product.price && (
                  <div className="space-y-0.5">
                    <p className="text-2xl font-bold text-primary">
                      ₹{Number(product.price).toLocaleString('en-IN')}
                    </p>
                    {product.moq && (
                      <p className="text-xs text-muted-foreground">
                        MOQ: {product.moq} {lang === 'hi' ? 'इकाई' : lang === 'ta' ? 'அலகுகள்' : 'units'}
                      </p>
                    )}
                  </div>
                )}

                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                  {getTranslatedField('description', lang) || 'Product description will appear here...'}
                </p>

                {/* Specs Preview */}
                {Object.keys(product.specs || {}).length > 0 && (
                  <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs pt-2 border-t border-border">
                    {Object.entries(product.specs).slice(0, 4).map(([k, v]) => v && (
                      <div key={k}>
                        <span className="text-muted-foreground">{k}:</span>{' '}
                        <span className="font-medium">{v}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Seller Info */}
                <div className="flex items-center gap-2 pt-2 border-t border-border">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center text-white text-xs font-bold">
                    S
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold">Seller Name</p>
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <MapPin className="w-2.5 h-2.5" />
                      Mumbai, Maharashtra
                    </div>
                  </div>
                  <Shield className="w-4 h-4 text-green-500" />
                </div>

                {/* CTA */}
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 text-xs h-9">
                    <Phone className="w-3.5 h-3.5 mr-1" />
                    Contact Supplier
                  </Button>
                  <Button size="sm" variant="outline" className="text-xs h-9">
                    <MessageCircle className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}