import React, { useState, useRef } from 'react';
import { Upload, ImagePlus, ScanSearch, Sparkles, X, Loader2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { extractFromImage } from '@/lib/aiServices';

const STEPS = [
  { label: 'Uploading image...', icon: Upload },
  { label: 'AI scanning product...', icon: ScanSearch },
  { label: 'Extracting details...', icon: Sparkles },
  { label: 'Generating listing...', icon: Check },
];

export default function ImageExtractor({ onExtracted }) {
  const [images, setImages] = useState([]);
  const [extracting, setExtracting] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [extracted, setExtracted] = useState(null);
  const fileRef = useRef(null);

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const newImages = files.map(f => ({
      file: f,
      url: URL.createObjectURL(f),
      name: f.name,
    }));
    setImages(prev => [...prev, ...newImages]);

    // Auto-extract from first image
    if (images.length === 0) {
      setExtracting(true);
      setCurrentStep(0);

      // Animate through steps
      for (let i = 0; i < STEPS.length; i++) {
        setCurrentStep(i);
        await new Promise(r => setTimeout(r, 800));
      }

      const result = await extractFromImage(files[0]);
      setExtracted(result);
      setExtracting(false);
    }
  };

  const removeImage = (idx) => {
    setImages(prev => prev.filter((_, i) => i !== idx));
  };

  const applyExtraction = () => {
    if (extracted && onExtracted) {
      onExtracted({
        ...extracted,
        images: images.map(img => img.url),
      });
      setExtracted(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        onClick={() => fileRef.current?.click()}
        className="border-2 border-dashed border-primary/30 rounded-xl p-6 text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all group"
      >
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleFiles}
        />
        <div className="flex flex-col items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/10 to-orange-100 flex items-center justify-center group-hover:scale-110 transition-transform">
            <ImagePlus className="w-7 h-7 text-primary" />
          </div>
          <div>
            <p className="font-semibold text-sm">Upload Product Images</p>
            <p className="text-xs text-muted-foreground mt-1">
              AI will auto-extract product details from your images
            </p>
          </div>
        </div>
      </div>

      {/* Image Thumbnails */}
      {images.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {images.map((img, i) => (
            <div key={i} className="relative group w-20 h-20 rounded-lg overflow-hidden border border-border">
              <img src={img.url} alt="" className="w-full h-full object-cover" />
              <button
                onClick={() => removeImage(i)}
                className="absolute top-0.5 right-0.5 w-5 h-5 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3 text-white" />
              </button>
            </div>
          ))}
          <button
            onClick={() => fileRef.current?.click()}
            className="w-20 h-20 rounded-lg border-2 border-dashed border-border flex items-center justify-center hover:border-primary/40 transition-colors"
          >
            <ImagePlus className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      )}

      {/* Extraction Progress */}
      {extracting && (
        <div className="bg-gradient-to-r from-primary/5 to-orange-50 border border-primary/20 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Sparkles className="w-4 h-4 animate-pulse" />
            AI Extracting Product Information...
          </div>
          <div className="space-y-2">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const isActive = i === currentStep;
              const isDone = i < currentStep;
              return (
                <div key={i} className={`flex items-center gap-3 text-sm transition-all ${
                  isActive ? 'text-primary font-medium' : isDone ? 'text-muted-foreground' : 'text-muted-foreground/40'
                }`}>
                  {isDone ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : isActive ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Icon className="w-4 h-4" />
                  )}
                  {step.label}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Extracted Results */}
      {extracted && !extracting && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
              <Check className="w-4 h-4" />
              Product Details Extracted!
            </div>
            <Button onClick={applyExtraction} size="sm" className="bg-green-600 hover:bg-green-700 text-white">
              Apply to Form
            </Button>
          </div>
          <div className="grid gap-2 text-sm">
            <div><span className="text-muted-foreground">Title:</span> <span className="font-medium">{extracted.title}</span></div>
            <div><span className="text-muted-foreground">Category:</span> <span className="font-medium">{extracted.category}</span></div>
            <div><span className="text-muted-foreground">Description:</span> <span className="text-xs">{extracted.description}</span></div>
          </div>
        </div>
      )}
    </div>
  );
}