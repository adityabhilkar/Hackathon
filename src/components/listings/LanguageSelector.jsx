import React from 'react';
import { LANGUAGES } from '@/lib/mockData';
import { Globe, Check } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';

export default function LanguageSelector({ selected, onChange, label = 'Input Language' }) {
  const current = LANGUAGES.find(l => l.code === selected) || LANGUAGES[0];

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="gap-2 h-9 px-3 text-sm border-border/60 hover:border-primary/40 hover:bg-primary/5 transition-all">
          <Globe className="w-3.5 h-3.5 text-primary" />
          <span className="hidden sm:inline text-muted-foreground text-xs">{label}:</span>
          <span className="font-medium">{current.flag} {current.nativeName}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-56 p-1.5" align="start">
        <p className="px-2 py-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Select Language
        </p>
        <div className="space-y-0.5">
          {LANGUAGES.map(lang => (
            <button
              key={lang.code}
              onClick={() => onChange(lang.code)}
              className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-md text-sm transition-all ${
                selected === lang.code
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'hover:bg-muted text-foreground'
              }`}
            >
              <span className="text-base">{lang.flag}</span>
              <span className="flex-1 text-left">{lang.nativeName}</span>
              <span className="text-xs text-muted-foreground">{lang.name}</span>
              {selected === lang.code && <Check className="w-3.5 h-3.5 text-primary" />}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}