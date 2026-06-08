import { usePortfolio } from '../hooks/usePortfolio';
import { MapPin } from 'lucide-react';

export default function ExperienceSection() {
  const { experience } = usePortfolio();

  return (
    <section id="experience" className="py-28 bg-[#0C0C0C]" style={{ scrollMarginTop: '80px' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <span className="text-xs font-kanit font-medium text-white/25 tracking-[0.3em] uppercase">03 — Experience</span>
          <h2 className="hero-heading font-kanit font-black text-4xl md:text-6xl mt-2 leading-tight">Work History</h2>
        </div>

        <div className="space-y-0">
          {experience.map((exp, i) => (
            <div key={i}>
              <div className="py-10 flex flex-col md:flex-row gap-6 md:gap-12 group">
                {/* Number */}
                <div className="flex-shrink-0 w-16">
                  <span className="font-mono text-3xl font-bold text-white/10 group-hover:text-white/20 transition-colors">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="font-kanit font-bold text-xl text-white">{exp.role}</h3>
                      <div className="font-kanit font-semibold text-white/50 text-base mt-0.5">{exp.company}</div>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <span className="font-mono text-xs text-white/40 bg-white/5 border border-white/8 px-3 py-1 rounded-full">{exp.period}</span>
                      <span className="flex items-center gap-1 text-xs text-white/30 font-kanit">
                        <MapPin size={10} />{exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-white/50 font-kanit text-sm leading-relaxed mb-4"
                     style={{ wordBreak: 'normal', overflowWrap: 'normal' }}>
                    {exp.summary}
                  </p>

                  <ul className="space-y-2">
                    {exp.highlights.slice(0, 3).map((h, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-white/60 font-kanit">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-white/30 flex-shrink-0" />
                        <span style={{ wordBreak: 'normal', overflowWrap: 'normal' }}>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {i < experience.length - 1 && <div className="border-t border-white/5" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
