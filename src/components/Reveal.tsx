import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: 'up' | 'scale';
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'up',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      return (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        typeof IntersectionObserver === 'undefined'
      );
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) return;

    const revealIfInView = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.96) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInView()) return;

    let observer: IntersectionObserver | null = null;
    try {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
              setVisible(true);
              observer?.unobserve(node);
              break;
            }
          }
        },
        {
          threshold: 0.08,
          rootMargin: '0px 0px -24px 0px',
        }
      );
      observer.observe(node);
    } catch {
      setVisible(true);
    }

    const handleScrollFallback = () => {
      if (revealIfInView()) {
        window.removeEventListener('scroll', handleScrollFallback);
        observer?.disconnect();
      }
    };

    window.addEventListener('scroll', handleScrollFallback, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', handleScrollFallback);
    };
  }, [visible]);

  const hiddenTransform =
    variant === 'scale'
      ? 'opacity-0 scale-[0.98] translate-y-3'
      : 'opacity-0 translate-y-4';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      className={`transition-[opacity,transform] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? 'opacity-100 scale-100 translate-y-0' : hiddenTransform
      } ${className}`}
    >
      {children}
    </div>
  );
}
