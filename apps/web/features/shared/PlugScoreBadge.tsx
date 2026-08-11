import { Flame } from 'lucide-react';
import { getPlugScoreState } from '@komrade/utils';

interface PlugScoreBadgeProps {
  score: number;
  size?: 'sm' | 'md';
}

const STATE_STYLES = {
  BLAZING: 'bg-primary/15 text-primary border-primary/30',
  GROWING: 'bg-secondary/15 text-secondary border-secondary/30',
  CHILL: 'bg-white/5 text-gray-400 border-white/10',
} as const;

export default function PlugScoreBadge({ score, size = 'sm' }: PlugScoreBadgeProps) {
  const state = getPlugScoreState(score);
  const sizeClasses = size === 'md' ? 'px-4 py-2 text-base gap-2' : 'px-2.5 py-1 text-xs gap-1';

  return (
    <span
      className={`inline-flex items-center rounded-full border font-black backdrop-blur-md ${sizeClasses} ${STATE_STYLES[state]}`}
    >
      <Flame size={size === 'md' ? 18 : 12} fill="currentColor" />
      {score}
    </span>
  );
}
