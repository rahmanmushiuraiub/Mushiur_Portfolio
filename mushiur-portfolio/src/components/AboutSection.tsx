import { usePortfolio } from '../hooks/usePortfolio';
import { GraduationCap, Award, Users } from 'lucide-react';

export default function AboutSection() {
  const { profile, education } = usePortfolio();

  const stats = [
    { label: 'CGPA', value: '3.93', sub: 'out of 4.0' },
    { label: "Dean's Awards", value: '5×', sub: 'consecutive' },
    { label: 'Projects', value: '10+', sub: 'built & shipped' },
  ];

  return (
    <section id="about" className="py-28 bg-[#0C0C0C]" style={{ scrollMarginTop: '80px' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <span className="text-xs font-kanit font-medium text-white/25 tracking-[0.3em] uppercase">01 — About</span>
          <h2 className="hero-heading font-kanit font-black text-4xl md:text-6xl mt-2 leading-tight">Who I Am</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Bio */}
          <div>
            <p
              className="text-white/70 font-kanit font-light text-lg leading-relaxed mb-8"
              style={{ wordBreak: 'normal', overflowWrap: 'normal' }}
            >
              {profile.bio}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map(s => (
                <div key={s.label} className="p-4 rounded-xl border border-white/8 bg-white/3">
                  <div className="hero-heading font-kanit font-black text-2xl md:text-3xl">{s.value}</div>
                  <div className="text-white/60 font-kanit text-xs font-medium mt-1 uppercase tracking-widest">{s.label}</div>
                  <div className="text-white/30 font-kanit text-xs mt-0.5">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                <GraduationCap size={16} className="text-white/50" />
              </div>
              <span className="text-xs font-kanit font-medium text-white/40 tracking-[0.2em] uppercase">Education</span>
            </div>

            <div className="space-y-6">
              {education.map((edu, i) => (
                <div key={i} className="pl-4 border-l border-white/10">
                  <div className="text-white/80 font-kanit font-semibold text-base">{edu.institution}</div>
                  <div className="text-white/50 font-kanit text-sm mt-0.5">{edu.degree}</div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="font-mono text-xs text-white/25 bg-white/5 px-2 py-0.5 rounded">{edu.period}</span>
                    <span className="text-xs text-emerald-400/70 font-kanit font-medium">{edu.grade}</span>
                  </div>
                  {edu.note && (
                    <div className="text-white/30 font-kanit text-xs mt-2 italic">{edu.note}</div>
                  )}
                </div>
              ))}
            </div>

            {/* Specialization pills */}
            <div className="mt-8">
              <div className="text-xs font-kanit text-white/25 tracking-[0.2em] uppercase mb-3">Specialization</div>
              <div className="flex flex-wrap gap-2">
                {profile.specialization.split(' · ').map(s => (
                  <span
                    key={s}
                    className="px-3 py-1.5 rounded-full border border-white/10 bg-white/3 text-xs font-kanit font-medium text-white/60 hover:text-white hover:border-white/20 transition-colors"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
