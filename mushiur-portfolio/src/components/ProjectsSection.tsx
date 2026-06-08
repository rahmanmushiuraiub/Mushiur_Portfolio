import { usePortfolio } from '../hooks/usePortfolio';
import { ExternalLink, Star } from 'lucide-react';

export default function ProjectsSection() {
  const { projects } = usePortfolio();
  const sorted = [...projects].sort((a, b) => (b.highlight ? 1 : 0) - (a.highlight ? 1 : 0));

  return (
    <section id="projects" className="py-28 bg-[#080808]" style={{ scrollMarginTop: '80px' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <span className="text-xs font-kanit font-medium text-white/25 tracking-[0.3em] uppercase">04 — Projects</span>
          <h2 className="hero-heading font-kanit font-black text-4xl md:text-6xl mt-2 leading-tight">What I've Built</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sorted.map((project, i) => (
            <div
              key={project.id}
              className={`relative group rounded-2xl border p-6 flex flex-col transition-all duration-300 hover:translate-y-[-2px] hover:shadow-2xl ${
                project.highlight
                  ? 'border-white/15 bg-white/5 hover:border-white/25 col-span-1 sm:col-span-2 lg:col-span-1'
                  : 'border-white/8 bg-white/2 hover:border-white/15 hover:bg-white/4'
              }`}
            >
              {project.highlight && (
                <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 rounded-full bg-amber-400/10 border border-amber-400/20">
                  <Star size={10} className="text-amber-400" />
                  <span className="text-[10px] font-kanit font-medium text-amber-400 uppercase tracking-wider">Featured</span>
                </div>
              )}

              <div className="mb-4">
                <span className="font-mono text-xs text-white/20">{String(i + 1).padStart(2, '0')}</span>
              </div>

              <h3 className="font-kanit font-bold text-lg text-white mb-1">{project.title}</h3>
              <p className="font-kanit text-sm text-white/40 mb-3">{project.subtitle}</p>
              <p className="font-kanit text-sm text-white/60 leading-relaxed flex-1 mb-5"
                 style={{ wordBreak: 'normal', overflowWrap: 'normal' }}>
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.stack.map(s => (
                  <span key={s} className="px-2 py-0.5 rounded text-[11px] font-kanit font-medium text-white/45 border border-white/8 bg-white/3">
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-white/25">{project.year}</span>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/8 border border-white/12 text-white/70 hover:text-white hover:bg-white/12 transition-all text-xs font-kanit font-medium"
                  >
                    <ExternalLink size={11} />
                    Live Project
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
