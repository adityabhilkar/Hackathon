import React from 'react';
import { AlertTriangle, ArrowRight } from 'lucide-react';

export default function ProfanityChecker({ warnings }) {
  if (!warnings?.length) return null;

  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 space-y-2">
      <div className="flex items-center gap-2 text-sm font-semibold text-amber-700">
        <AlertTriangle className="w-4 h-4" />
        Content Warning ({warnings.length} issue{warnings.length > 1 ? 's' : ''})
      </div>
      <div className="space-y-1.5">
        {warnings.map((w, i) => (
          <div key={i} className="flex items-center gap-2 text-xs">
            <span className="text-red-500 font-medium line-through">{w.word}</span>
            <ArrowRight className="w-3 h-3 text-muted-foreground" />
            <span className="text-green-600 font-medium">{w.alternative}</span>
          </div>
        ))}
      </div>
    </div>
  );
}