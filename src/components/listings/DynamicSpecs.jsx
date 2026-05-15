import React from 'react';
import { Settings2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CATEGORIES } from '@/lib/mockData';

export default function DynamicSpecs({ category, specs, onChange }) {
  const categoryData = CATEGORIES[category];
  if (!categoryData) return null;

  const handleChange = (field, value) => {
    onChange({ ...specs, [field]: value });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Settings2 className="w-4 h-4 text-primary" />
        Specifications — {categoryData.icon} {category}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {categoryData.specs.map(field => (
          <div key={field} className="space-y-1">
            <Label className="text-xs text-muted-foreground">{field}</Label>
            <Input
              value={specs[field] || ''}
              onChange={(e) => handleChange(field, e.target.value)}
              placeholder={`Enter ${field.toLowerCase()}`}
              className="h-9 text-sm bg-white/80"
            />
          </div>
        ))}
      </div>
    </div>
  );
}