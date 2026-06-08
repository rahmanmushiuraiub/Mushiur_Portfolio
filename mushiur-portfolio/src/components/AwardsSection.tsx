import { usePortfolio } from '../hooks/usePortfolio';
import { Trophy, Users, Globe } from 'lucide-react';

const icons = [Trophy, Globe, Users, Trophy, Globe];

export default function AwardsSection() {
  const { awards, memberships } = usePortfolio();

  return (
    <section id="awards" className="py-28 bg-[#0C0C0C]" style={{ scrollMarginTop: '80px' }}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Awards */}
        <div className="mb-20">
          <div className="mb-14">
            <span className="text-xs font-kanit font-medium text-white/25 tracking-[0.3em] uppercase">05 — Recognition</span>
            <h2 className="hero-heading font-kanit font-black text-4xl md:text-6xl mt-2 leading-tight">Awards</h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            {awards.map((award, i) => {
              const Icon = icons[i % icons.length];
              return (
                <div key={i} className="p-6 rounded-2xl border border-white/8 bg-white/2 hover:border-white/15 hover:bg-white/4 transition-all duration-300 group">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:border-white/20 transition-colors">
                    <Icon size={18} className="text-white/40" />
                  </div>
                  <div className="font-kanit font-bold text-white text-base mb-1">{award.title}</div>
                  <div className="font-kanit text-xs text-white/40 mb-3 uppercase tracking-widest">{award.issuer} · {award.year}</div>
                  <p className="font-kanit text-sm text-white/55 leading-relaxed" style={{ wordBreak: 'normal', overflowWrap: 'normal' }}>
                    {award.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Memberships */}
        <div>
          <div className="mb-10">
            <span className="text-xs font-kanit font-medium text-white/25 tracking-[0.3em] uppercase">06 — Community</span>
            <h2 className="hero-heading font-kanit font-black text-4xl md:text-6xl mt-2 leading-tight">Memberships</h2>
          </div>

          <div className="space-y-0">
            {memberships.map((m, i) => (
              <div key={i}>
                <div className="py-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 group">
                  <div className="flex-shrink-0 w-12">
                    <span className="font-mono text-xl font-bold text-white/10 group-hover:text-white/20 transition-colors">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-1.5">
                      <span className="font-kanit font-bold text-white text-base">{m.org}</span>
                      <span className="px-2.5 py-0.5 rounded-full border border-white/10 text-[11px] font-kanit text-white/45 uppercase tracking-wider">{m.role}</span>
                    </div>
                    <p className="font-kanit text-sm text-white/45" style={{ wordBreak: 'normal', overflowWrap: 'normal' }}>{m.description}</p>
                  </div>
                </div>
                {i < memberships.length - 1 && <div className="border-t border-white/5" />}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
