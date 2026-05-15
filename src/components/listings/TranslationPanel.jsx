import React, { useState, useEffect, useRef } from 'react';
import { Languages, ArrowRight, Loader2, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { translateText } from '@/lib/aiServices';
import { LANGUAGES } from '@/lib/mockData';
import LanguageSelector from './LanguageSelector';

export default function TranslationPanel({ initialText = '', sourceLang = 'en', onTranslation }) {
  const [input, setInput] = useState(initialText);
  const [output, setOutput] = useState('');
  const [targetLang, setTargetLang] = useState(sourceLang === 'en' ? 'hi' : 'en');
  const [isTranslating, setIsTranslating] = useState(false);
  const [copied, setCopied] = useState(false);
  const debounceRef = useRef(null);

  useEffect(() => {
    setInput(initialText);
  }, [initialText]);

  useEffect(() => {
    if (!input.trim()) {
      setOutput('');
      return;
    }

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      setIsTranslating(true);
      const result = await translateText(input, sourceLang, targetLang);
      setOutput(result);
      setIsTranslating(false);
      if (onTranslation) onTranslation({ text: result, lang: targetLang });
    }, 600);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [input, sourceLang, targetLang]);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sourceLangInfo = LANGUAGES.find(l => l.code === sourceLang);
  const targetLangInfo = LANGUAGES.find(l => l.code === targetLang);

  return (
    <div className="bg-gradient-to-br from-secondary/5 to-blue-50 border border-secondary/20 rounded-xl p-4 space-y-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-secondary">
        <Languages className="w-4 h-4" />
        Real-time Translation
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Source */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{sourceLangInfo?.flag} {sourceLangInfo?.nativeName || 'Source'}</span>
          </div>
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type or paste text here..."
            className="text-sm min-h-[80px] resize-none bg-white/80"
          />
        </div>

        {/* Target */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <LanguageSelector
              selected={targetLang}
              onChange={setTargetLang}
              label="Translate to"
            />
          </div>
          <div className="relative">
            <div className="min-h-[80px] bg-white/80 border border-input rounded-md p-3 text-sm">
              {isTranslating ? (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span className="text-xs">Translating...</span>
                </div>
              ) : output ? (
                <p>{output}</p>
              ) : (
                <p className="text-muted-foreground">Translation will appear here...</p>
              )}
            </div>
            {output && !isTranslating && (
              <Button
                onClick={handleCopy}
                variant="ghost"
                size="sm"
                className="absolute top-1 right-1 h-7 w-7 p-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}