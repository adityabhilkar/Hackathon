import React, { useEffect, useState } from 'react';
import { Shield, TrendingUp, Globe, Search, ImageIcon, Award } from 'lucide-react';
import { calculateQualityScore } from '@/lib/aiServices';

const SCORE_ITEMS = [
  { key: 'completeness', label: 'Completeness', max: 40, icon: TrendingUp, color: 'text-primary' },
  { key: 'translation', label: 'Translation', max: 20, icon: Globe, color: 'text-blue-500' },
  { key: 'seo', label: 'SEO Quality', max: 20, icon: Search, color: 'text-green-500' },
  { key: 'image', label: 'Image Quality', max: 10, icon: ImageIcon, color: 'text-purple-500' },
  { key: 'trust', label: 'Trust Score', max: 10, icon: Shield, color: 'text-amber-500' },
];

function ScoreRing({ score, size = 80 }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = () => {
      start += 2;
      if (start > score) start = score;
      setAnimatedScore(start);
      if (start < score) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [score]);

  const offset = circumference - (animatedScore / 100) * circumference;
  const color = animatedScore >= 80 ? '#22c55e' : animatedScore >= 60 ? '#f59e0b' : animatedScore >= 40 ? '#f97316' : '#ef4444';

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="6"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-bold" style={{ color }}>{animatedScore}</span>
        <span className="text-[10px] text-muted-foreground">/ 100</span>
      </div>
    </div>
  );
}

export default function QualityScore({ product }) {
  const { score, breakdown } = calculateQualityScore(product);
  const label = score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : score >= 40 ? 'Fair' : 'Needs Work';

  return (
    <div className="bg-card border border-border/60 rounded-xl p-4 space-y-4">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Award className="w-4 h-4 text-primary" />
        AI Quality Score
      </div>

      <div className="flex items-center gap-4">
        <ScoreRing score={score} />
        <div>
          <p className="font-bold text-lg">{label}</p>
          <p className="text-xs text-muted-foreground">
            {score >= 80 ? 'Your listing is ready to attract buyers!' :
             score >= 60 ? 'Good start! Add more details to improve.' :
             'Complete more fields to improve visibility.'}
          </p>
        </div>
      </div>

      <div className="space-y-2.5">
        {SCORE_ITEMS.map(item => {
          const value = breakdown[item.key] || 0;
          const pct = (value / item.max) * 100;
          const Icon = item.icon;
          return (
            <div key={item.key} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <Icon className={`w-3 h-3 ${item.color}`} />
                  <span className="text-muted-foreground">{item.label}</span>
                </div>
                <span className="font-medium">{value}/{item.max}</span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${pct}%`,
                    background: pct >= 80 ? '#22c55e' : pct >= 50 ? '#f59e0b' : '#ef4444',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}