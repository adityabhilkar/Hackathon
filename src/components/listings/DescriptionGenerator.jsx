import React, { useState } from 'react';
import { Sparkles, Loader2, ChevronDown, ChevronUp, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { generateDescription } from '@/lib/aiServices';

export default function DescriptionGenerator({ productName, category, onApply }) {
  const [generated, setGenerated] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const handleGenerate = async () => {
    if (!productName?.trim()) return;
    setIsGenerating(true);
    const result = await generateDescription(productName, category || 'General');
    setGenerated(result);
    setIsGenerating(false);
    setExpanded(true);
  };

  const copyField = (field, text) => {
    navigator.clipboard.writeText(typeof text === 'string' ? text : text.join(', '));
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="space-y-3">
      <Button
        onClick={handleGenerate}
        disabled={isGenerating || !productName?.trim()}
        className="gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-lg shadow-purple-500/20"
      >
        {isGenerating ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Sparkles className="w-4 h-4" />
        )}
        {isGenerating ? 'AI Generating...' : 'Generate AI Description'}
      </Button>

      {generated && (
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-xl overflow-hidden">
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full flex items-center justify-between p-3 text-sm font-semibold text-purple-700 hover:bg-purple-50/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              AI Generated Content
            </div>
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {expanded && (
            <div className="px-4 pb-4 space-y-4">
              {/* Short Description */}
              <DescSection
                title="Short Description"
                content={generated.short}
                onCopy={() => copyField('short', generated.short)}
                isCopied={copiedField === 'short'}
                onApply={() => onApply?.({ field: 'description', value: generated.short })}
              />

              {/* Detailed Description */}
              <DescSection
                title="Detailed Description"
                content={generated.detailed}
                onCopy={() => copyField('detailed', generated.detailed)}
                isCopied={copiedField === 'detailed'}
                onApply={() => onApply?.({ field: 'description', value: generated.detailed })}
              />

              {/* Highlights */}
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-purple-700">Key Highlights</p>
                <ul className="space-y-1">
                  {generated.highlights.map((h, i) => (
                    <li key={i} className="text-xs flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">✓</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Applications */}
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-purple-700">Applications</p>
                <div className="flex flex-wrap gap-1.5">
                  {generated.applications.map((a, i) => (
                    <span key={i} className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function DescSection({ title, content, onCopy, isCopied, onApply }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-purple-700">{title}</p>
        <div className="flex gap-1">
          <Button onClick={onCopy} variant="ghost" size="sm" className="h-6 px-2 text-xs gap-1">
            {isCopied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
            {isCopied ? 'Copied' : 'Copy'}
          </Button>
          <Button onClick={onApply} variant="ghost" size="sm" className="h-6 px-2 text-xs text-purple-600">
            Apply
          </Button>
        </div>
      </div>
      <p className="text-xs text-foreground/80 bg-white/60 rounded-lg p-2.5 leading-relaxed">{content}</p>
    </div>
  );
}