import React from 'react';
import { Edit, Trash2, Globe, Star, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LANGUAGES } from '@/lib/mockData';
import { calculateQualityScore } from '@/lib/aiServices';

export default function ProductCard({ product, onEdit, onDelete }) {
  const { score } = calculateQualityScore(product);
  const translatedLangs = Object.keys(product.translations || {});
  const defaultImage = 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop';
  const scoreColor = score >= 80 ? 'text-green-600 bg-green-50' : score >= 60 ? 'text-amber-600 bg-amber-50' : 'text-red-600 bg-red-50';

  return (
    <div className="bg-card border border-border/60 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
      {/* Image */}
      <div className="relative h-40 bg-muted">
        <img
          src={product.images?.[0] || defaultImage}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2">
          <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${scoreColor}`}>
            <Award className="w-3 h-3" />
            {score}
          </div>
        </div>
        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
          <Button onClick={() => onEdit(product)} size="sm" className="bg-white text-foreground hover:bg-white/90 gap-1.5 h-8">
            <Edit className="w-3.5 h-3.5" /> Edit
          </Button>
          <Button onClick={() => onDelete(product.id)} size="sm" variant="destructive" className="gap-1.5 h-8">
            <Trash2 className="w-3.5 h-3.5" /> Delete
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-3.5 space-y-2">
        <h3 className="font-semibold text-sm leading-tight line-clamp-2">{product.name || 'Untitled Product'}</h3>

        {product.category && (
          <Badge variant="secondary" className="text-[10px] h-5">
            {product.category}
          </Badge>
        )}

        {product.price && (
          <p className="text-base font-bold text-primary">
            ₹{Number(product.price).toLocaleString('en-IN')}
          </p>
        )}

        {/* Languages */}
        {translatedLangs.length > 0 && (
          <div className="flex items-center gap-1.5 pt-1">
            <Globe className="w-3 h-3 text-muted-foreground" />
            <div className="flex gap-1">
              {translatedLangs.map(code => {
                const lang = LANGUAGES.find(l => l.code === code);
                return lang ? (
                  <span key={code} className="text-xs" title={lang.name}>{lang.flag}</span>
                ) : null;
              })}
            </div>
          </div>
        )}

        <p className="text-[11px] text-muted-foreground">
          Updated {new Date(product.updatedAt || product.createdAt).toLocaleDateString('en-IN')}
        </p>
      </div>
    </div>
  );
}