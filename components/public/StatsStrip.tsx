// file: components/public/StatsStrip.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { Briefcase, GraduationCap, Trophy, Users } from 'lucide-react';

interface StatsStripProps {
  stats: {
    activeJobs: number;
    activeAdmissions: number;
    resultsOut: number;
    totalUsers: number;
  };
}

/* Eased counter — starts fast, decelerates towards the target */
function AnimatedNumber({ value, duration = 1200 }: { value: number; duration?: number }) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (value === 0) { setDisplay(0); return; }

    startTimeRef.current = null;

    const tick = (now: number) => {
      if (!startTimeRef.current) startTimeRef.current = now;
      const elapsed = now - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current !== null) cancelAnimationFrame(rafRef.current); };
  }, [value, duration]);

  return <>{display.toLocaleString()}</>;
}

const items = [
  {
    key: 'activeJobs' as const,
    label: 'Active Jobs',
    suffix: '+',
    icon: Briefcase,
    gradient: 'from-blue-500 to-indigo-600',
    glowColor: 'rgba(99,102,241,0.35)',
    ringColor: 'rgba(99,102,241,0.25)',
    labelColor: 'text-blue-400',
    bgAccent: 'from-blue-600/8 to-indigo-600/4',
    borderAccent: 'border-blue-500/15',
  },
  {
    key: 'activeAdmissions' as const,
    label: 'Admissions Open',
    suffix: '+',
    icon: GraduationCap,
    gradient: 'from-purple-500 to-fuchsia-600',
    glowColor: 'rgba(168,85,247,0.35)',
    ringColor: 'rgba(168,85,247,0.25)',
    labelColor: 'text-purple-400',
    bgAccent: 'from-purple-600/8 to-fuchsia-600/4',
    borderAccent: 'border-purple-500/15',
  },
  {
    key: 'resultsOut' as const,
    label: 'Results Out',
    suffix: '',
    icon: Trophy,
    gradient: 'from-amber-400 to-orange-500',
    glowColor: 'rgba(251,146,60,0.35)',
    ringColor: 'rgba(251,146,60,0.25)',
    labelColor: 'text-amber-400',
    bgAccent: 'from-amber-500/8 to-orange-500/4',
    borderAccent: 'border-amber-500/15',
  },
  {
    key: 'totalUsers' as const,
    label: 'Students Enrolled',
    suffix: '+',
    icon: Users,
    gradient: 'from-emerald-500 to-teal-500',
    glowColor: 'rgba(20,184,166,0.35)',
    ringColor: 'rgba(20,184,166,0.25)',
    labelColor: 'text-emerald-400',
    bgAccent: 'from-emerald-600/8 to-teal-600/4',
    borderAccent: 'border-emerald-500/15',
  },
];

export default function StatsStrip({ stats }: StatsStripProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((item) => {
        const Icon = item.icon;
        const value = stats[item.key];

        return (
          <div
            key={item.key}
            className={`
              group relative overflow-hidden rounded-2xl
              border ${item.borderAccent}
              bg-dark-900/70 backdrop-blur-sm
              transition-all duration-300 ease-out
              hover:-translate-y-1 hover:shadow-xl
              p-5
            `}
            style={{
              boxShadow: '0 0 0 1px rgba(255,255,255,0.03), 0 4px 24px rgba(0,0,0,0.2)',
            }}
          >
            {/* Background gradient wash — revealed on hover */}
            <div
              className={`
                absolute inset-0 bg-gradient-to-br ${item.bgAccent}
                opacity-0 group-hover:opacity-100
                transition-opacity duration-400 rounded-2xl
              `}
            />

            {/* Top-left glass sheen */}
            <div
              className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400"
              style={{
                background:
                  'radial-gradient(ellipse 70% 50% at 10% 0%, rgba(255,255,255,0.05) 0%, transparent 70%)',
              }}
            />

            {/* Content row */}
            <div className="relative flex items-center gap-4">
              {/* Icon block */}
              <div
                className={`
                  relative h-13 w-13 flex-shrink-0
                  flex items-center justify-center rounded-2xl
                  bg-gradient-to-br ${item.gradient}
                  transition-transform duration-300 group-hover:scale-110
                `}
                style={{
                  boxShadow: `0 6px 20px ${item.glowColor}, inset 0 1px 0 rgba(255,255,255,0.15)`,
                  width: '52px',
                  height: '52px',
                }}
              >
                <Icon className="h-6 w-6 text-white drop-shadow" />
                {/* Inner ring shimmer */}
                <div
                  className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/20"
                />
              </div>

              {/* Numeric value + label */}
              <div className="min-w-0">
                <p className="text-2xl font-extrabold tracking-tight leading-none tabular-nums">
                  <AnimatedNumber value={value} />
                  {item.suffix && (
                    <span className={`text-xl ${item.labelColor} ml-0.5`}>{item.suffix}</span>
                  )}
                </p>
                <p className={`text-xs mt-1.5 font-medium ${item.labelColor}`}>
                  {item.label}
                </p>
              </div>
            </div>

            {/* Bottom accent line — visible on hover */}
            <div
              className={`
                absolute bottom-0 left-4 right-4 h-[1px] rounded-full
                bg-gradient-to-r ${item.gradient}
                opacity-0 group-hover:opacity-50 transition-opacity duration-300
              `}
            />
          </div>
        );
      })}
    </div>
  );
}
