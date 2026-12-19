# Component Patterns — Vibe UI Delight

Drop-in React, Tailwind CSS, HTML, and TypeScript implementations referenced by `vibe-ui-delight`. Adapt palette tokens to match the project's existing design system.

## 1. Zero-Dependency Toast Notification System

```tsx
// types.ts
export type ToastType = 'success' | 'error' | 'info' | 'loading';
export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}
```

```tsx
// ToastItem.tsx
import React from 'react';

const icons: Record<ToastType, string> = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
  loading: '⟳',
};

const badgeStyles: Record<ToastType, string> = {
  success: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  error: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
  info: 'bg-sky-500/10 text-sky-500 border-sky-500/20',
  loading: 'bg-amber-500/10 text-amber-500 border-amber-500/20 animate-spin motion-reduce:animate-none',
};

export function ToastItem({ toast, onDismiss }: { toast: Toast; onDismiss: (id: string) => void }) {
  return (
    <div
      role={toast.type === 'error' ? 'alert' : 'status'}
      className="flex items-center gap-3 px-4 py-3 rounded-xl backdrop-blur-md bg-neutral-900/90 text-neutral-100 border border-neutral-800 shadow-xl shadow-black/20 transition-all duration-300 motion-reduce:transition-none"
    >
      <span className={`flex items-center justify-center w-6 h-6 rounded-full border text-xs font-bold ${badgeStyles[toast.type]}`}>
        {icons[toast.type]}
      </span>
      <p className="text-sm font-medium pr-2">{toast.message}</p>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        className="text-neutral-400 hover:text-neutral-200 text-xs ml-auto p-1 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        aria-label="Dismiss notification"
      >
        ✕
      </button>
    </div>
  );
}
```

## 2. Skeleton Shimmer (with Reduced-Motion Support)

```css
@keyframes shimmer {
  100% { transform: translateX(100%); }
}

.animate-shimmer {
  position: relative;
  overflow: hidden;
}

.animate-shimmer::after {
  position: absolute;
  inset: 0;
  transform: translateX(-100%);
  background-image: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0,
    rgba(255, 255, 255, 0.06) 20%,
    rgba(255, 255, 255, 0.15) 60%,
    rgba(255, 255, 255, 0)
  );
  animation: shimmer 1.5s infinite;
  content: '';
}

@media (prefers-reduced-motion: reduce) {
  .animate-shimmer::after {
    animation: none;
    background-image: none;
  }
}
```

```tsx
// CardSkeleton.tsx
export function CardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="p-5 rounded-2xl border border-neutral-800/80 bg-neutral-900/40 space-y-4 animate-shimmer"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-neutral-800/80" />
        <div className="space-y-2 flex-1">
          <div className="h-3.5 w-1/3 rounded bg-neutral-800/80" />
          <div className="h-2.5 w-1/4 rounded bg-neutral-800/50" />
        </div>
      </div>
      <div className="space-y-2 pt-2">
        <div className="h-3 w-full rounded bg-neutral-800/60" />
        <div className="h-3 w-4/5 rounded bg-neutral-800/60" />
      </div>
      <div className="h-9 w-full rounded-xl bg-neutral-800/40 mt-4" />
    </div>
  );
}
```

## 3. Empty State

```tsx
export function EmptyState({
  title = 'No items found',
  description = 'Get started by creating your first item or adjust your search filter.',
  actionLabel = 'Create New',
  onAction,
}: {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-10 border border-dashed border-neutral-800 rounded-2xl bg-neutral-900/20 max-w-md mx-auto my-8">
      <div
        aria-hidden="true"
        className="w-12 h-12 rounded-2xl bg-neutral-800/60 border border-neutral-700/50 flex items-center justify-center text-xl mb-4 text-neutral-400"
      >
        ✦
      </div>
      <h3 className="text-base font-semibold text-neutral-200">{title}</h3>
      <p className="text-xs text-neutral-400 mt-1 mb-5 max-w-xs leading-relaxed">{description}</p>
      {onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-neutral-100 text-neutral-900 hover:bg-white active:scale-95 motion-reduce:transform-none transition-all shadow-md shadow-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <span aria-hidden="true">+</span> {actionLabel}
        </button>
      )}
    </div>
  );
}
```

## 4. Tactile Button

```tsx
export function TactileButton({
  children,
  onClick,
  isLoading,
  variant = 'primary',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  isLoading?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
}) {
  const styles = {
    primary: 'bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-semibold shadow-lg shadow-emerald-500/20',
    secondary: 'bg-neutral-800 hover:bg-neutral-700 text-neutral-100 border border-neutral-700/70',
    ghost: 'hover:bg-neutral-800/60 text-neutral-300 hover:text-white',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isLoading}
      aria-busy={isLoading || undefined}
      className={`relative inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-sm transition-all duration-200 ease-out active:scale-95 motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 disabled:opacity-50 disabled:pointer-events-none ${styles[variant]}`}
    >
      {isLoading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin motion-reduce:animate-none" />
      ) : null}
      {children}
    </button>
  );
}
```

## 5. Mobile Bottom Action Bar (Thumb Zone)

```html
<nav
  aria-label="Primary mobile navigation"
  class="md:hidden fixed bottom-0 left-0 right-0 z-50 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-neutral-950/80 backdrop-blur-xl border-t border-neutral-800 flex items-center justify-around"
>
  <button type="button" class="min-w-[44px] min-h-[44px] flex flex-col items-center justify-center gap-1 text-xs text-neutral-400 hover:text-neutral-100 active:scale-90 transition-transform motion-reduce:transform-none">
    <span aria-hidden="true" class="text-base">⌂</span>
    <span>Home</span>
  </button>
  <button type="button" class="min-w-[44px] min-h-[44px] flex flex-col items-center justify-center gap-1 text-xs text-neutral-400 hover:text-neutral-100 active:scale-90 transition-transform motion-reduce:transform-none">
    <span aria-hidden="true" class="text-base">⌕</span>
    <span>Search</span>
  </button>
  <button type="button" aria-label="Create new item" class="flex items-center justify-center w-11 h-11 rounded-full bg-emerald-500 text-neutral-950 font-bold active:scale-90 transition-transform motion-reduce:transform-none shadow-lg shadow-emerald-500/30">
    +
  </button>
  <button type="button" class="min-w-[44px] min-h-[44px] flex flex-col items-center justify-center gap-1 text-xs text-neutral-400 hover:text-neutral-100 active:scale-90 transition-transform motion-reduce:transform-none">
    <span aria-hidden="true" class="text-base">⚙</span>
    <span>Settings</span>
  </button>
</nav>
```

## 6. Visual Surface Elevation Tokens (CSS)

```css
:root {
  --surface-canvas: #09090b;
  --surface-card: rgba(24, 24, 27, 0.72);
  --surface-elevated: rgba(39, 39, 42, 0.88);
  --border-subtle: rgba(63, 63, 70, 0.55);
}

.surface-glass {
  background: var(--surface-card);
  border: 1px solid var(--border-subtle);
  backdrop-filter: blur(12px);
}
```

## 7. Optional Web Audio & Haptic Feedback Helper

```ts
// vibeFeedback.ts
class VibeFeedback {
  private ctx: AudioContext | null = null;
  enabled = true;

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!this.ctx && AudioCtx) this.ctx = new AudioCtx();
    return this.ctx;
  }

  playPop() {
    if (!this.enabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {
      // Blocked by autoplay policy — silently ignore
    }
  }

  triggerHaptic(pattern: number | number[] = 10) {
    if (!this.enabled) return;
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(pattern);
    }
  }
}

export const feedback = new VibeFeedback();
```
