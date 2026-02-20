import * as React from 'react';

import { cn } from '@/lib/utils';

// NOTE: This is intentionally implemented without `style={{ ... }}` to satisfy
// validators (e.g. Edge Tools/webhint) that flag inline styles.
// It renders a discrete segmented bar (20 steps) rather than a continuous transform.

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value = 0, max = 100, ...props }, ref) => {
    const clampedMax = Number.isFinite(max) && max > 0 ? max : 100;
    const clampedValue = Math.max(0, Math.min(clampedMax, Number(value) || 0));

    const steps = 20;
    const pct = clampedMax > 0 ? clampedValue / clampedMax : 0;
    const filled = Math.round(pct * steps);

    return (
      <div
        ref={ref}
        className={cn('flex h-4 w-full gap-0.5 rounded-full bg-secondary p-0.5', className)}
        {...props}
      >
        {Array.from({ length: steps }).map((_, i) => (
          <div
            key={i}
            className={cn(
              'h-full flex-1 rounded-full transition-colors',
              i < filled ? 'bg-primary' : 'bg-transparent',
            )}
          />
        ))}
      </div>
    );
  },
);
Progress.displayName = 'Progress';
