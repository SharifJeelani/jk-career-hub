'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, Briefcase, GraduationCap, BookOpen, Trophy, Award, Headphones, ArrowRight, Sparkles, TrendingUp } from 'lucide-react';

const quickLinks = [
  { label: 'Latest Jobs', href: '/jobs', icon: Briefcase, color: 'from-blue-500 to-indigo-600', glow: 'rgba(99,102,241,0.4)', textColor: 'text-blue-300' },
  { label: 'Admissions', href: '/admissions', icon: GraduationCap, color: 'from-purple-500 to-violet-600', glow: 'rgba(168,85,247,0.4)', textColor: 'text-purple-300' },
  { label: 'Entrance Exams', href: '/entrance-exams', icon: BookOpen, color: 'from-orange-500 to-amber-500', glow: 'rgba(249,115,22,0.4)', textColor: 'text-orange-300' },
  { label: 'Results', href: '/results', icon: Trophy, color: 'from-emerald-500 to-teal-500', glow: 'rgba(16,185,129,0.4)', textColor: 'text-emerald-300' },
  { label: 'Scholarships', href: '/scholarships', icon: Award, color: 'from-amber-400 to-yellow-500', glow: 'rgba(251,191,36,0.4)', textColor: 'text-amber-300' },
  { label: 'Get Guidance', href: '/guidance', icon: Headphones, color: 'from-amber-400 to-orange-500', glow: 'rgba(251,191,36,0.5)', textColor: 'text-amber-200', featured: true },
];

const marqueeItems = [
  '🔔 JKSSB Finance Accounts Vacancy 2024',
  '🎓 Kashmir University Admissions Open',
  '📋 JK Police Sub-Inspector Result Out',
  '📚 NIT Srinagar B.Tech Admissions',
  '💼 JKPSC Combined Services 2024',
  '🏆 JKCET 2024 Rank List Published',
  '🎯 JK Bank PO Exam Date Announced',
  '📝 NEET UG Counselling J&K Round 3',
];

export default function HeroSection() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <section className="relative overflow-hidden">
      {/* ── Layered 3D background ── */}
      <div className="absolute inset-0 bg-dark-950" />
      {/* Primary orb */}
      <div
        className="absolute top-[-20%] left-[10%] w-[700px] h-[700px] rounded-full opacity-40 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, rgba(139,92,246,0.12) 40%, transparent 70%)',
          filter: 'blur(60px)',
          animation: 'float 8s ease-in-out infinite',
        }}
      />
      {/* Secondary orb */}
      <div
        className="absolute bottom-[-10%] right-[5%] w-[500px] h-[500px] rounded-full opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.2) 0%, rgba(16,185,129,0.1) 40%, transparent 70%)',
          filter: 'blur(50px)',
          animation: 'float 10s ease-in-out infinite reverse',
        }}
      />
      {/* Gold accent */}
      <div
        className="absolute top-[30%] right-[20%] w-[300px] h-[300px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(251,191,36,0.3) 0%, transparent 70%)',
          filter: 'blur(40px)',
          animation: 'float 12s ease-in-out infinite',
          animationDelay: '3s',
        }}
      />
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99,102,241,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 container-main pt-10 pb-8">
        {/* ── Badge ── */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold border"
            style={{
              background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(6,182,212,0.1))',
              borderColor: 'rgba(99,102,241,0.3)',
              boxShadow: '0 0 20px rgba(99,102,241,0.1)',
            }}
          >
            <Sparkles className="h-3 w-3 text-primary-400 animate-pulse" />
            <span className="text-primary-300">J&K's #1 Career & Opportunities Platform</span>
            <TrendingUp className="h-3 w-3 text-emerald-400" />
          </div>
        </div>

        {/* ── Main headline ── */}
        <div className="text-center mb-8">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-4"
            style={{
              background: 'linear-gradient(135deg, #e2e8f0 0%, #c7d2fe 30%, #a5b4fc 60%, #818cf8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: 'none',
              filter: 'drop-shadow(0 0 30px rgba(99,102,241,0.3))',
            }}
          >
            Your Career
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #fcd34d 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 20px rgba(251,191,36,0.4))',
              }}
            >
              Starts Here
            </span>
          </h1>
          <p className="text-dark-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Discover government jobs, college admissions, entrance exams, scholarships & career guidance — all in one place for Jammu & Kashmir.
          </p>
        </div>

        {/* ── Search Bar ── */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
          <div
            className="flex items-center gap-3 p-2 rounded-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(15,23,42,0.95) 0%, rgba(8,12,22,0.98) 100%)',
              border: '1px solid rgba(99,102,241,0.2)',
              boxShadow: '0 0 0 1px rgba(255,255,255,0.04), 0 8px 32px rgba(0,0,0,0.4), 0 0 60px rgba(99,102,241,0.08)',
            }}
          >
            <Search className="h-5 w-5 text-dark-400 ml-2 flex-shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search jobs, exams, admissions, results..."
              className="flex-1 bg-transparent text-sm text-dark-100 placeholder-dark-500 outline-none py-2"
            />
            <button
              type="submit"
              className="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
              style={{
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                boxShadow: '0 4px 15px rgba(99,102,241,0.3)',
              }}
            >
              Search <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="flex items-center gap-2 mt-2.5 justify-center">
            <span className="text-xs text-dark-600">Popular:</span>
            {['JKSSB', 'JKPSC', 'KU Admissions', 'JK Police'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => router.push(`/search?q=${encodeURIComponent(tag)}`)}
                className="text-xs px-2.5 py-1 rounded-lg bg-dark-800/60 text-dark-400 hover:text-primary-300 hover:bg-primary-500/10 transition-all border border-dark-700/40"
              >
                {tag}
              </button>
            ))}
          </div>
        </form>

        {/* ── Quick Links Grid ── */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 max-w-3xl mx-auto">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group perspective"
              >
                <div
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl border border-dark-700/40 transition-all duration-300 text-center card-3d"
                  style={{
                    background: item.featured
                      ? 'linear-gradient(135deg, rgba(251,191,36,0.12), rgba(249,115,22,0.08))'
                      : 'linear-gradient(135deg, rgba(15,23,42,0.9) 0%, rgba(8,12,22,0.95) 100%)',
                    borderColor: item.featured ? 'rgba(251,191,36,0.3)' : undefined,
                  }}
                >
                  <div
                    className="h-10 w-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${item.color.replace('from-', '').replace(' to-', ', ')})`,
                      boxShadow: `0 4px 15px ${item.glow}`,
                    }}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <span className={`text-[10px] font-semibold leading-tight ${item.textColor} group-hover:brightness-125`}>
                    {item.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* ── Marquee ticker ── */}
      <div
        className="relative overflow-hidden border-t border-dark-800/50"
        style={{ background: 'linear-gradient(135deg, rgba(8,12,22,0.95), rgba(15,23,42,0.95))' }}
      >
        <div className="flex" style={{ animation: 'marquee 40s linear infinite' }}>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 whitespace-nowrap text-xs text-dark-400 py-2.5 px-8 border-r border-dark-800/40"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.02); }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
