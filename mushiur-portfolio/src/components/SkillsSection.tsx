import { usePortfolio } from '../hooks/usePortfolio';

export default function SkillsSection() {
  const { skills } = usePortfolio();

  return (
    <section id="skills" className="py-28 bg-[#080808]" style={{ scrollMarginTop: '80px' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <span className="text-xs font-kanit font-medium text-white/25 tracking-[0.3em] uppercase">02 — Skills</span>
          <h2 className="hero-heading font-kanit font-black text-4xl md:text-6xl mt-2 leading-tight">Tech Stack</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.categories.map((cat, i) => (
            <div
              key={cat.name}
              className="p-6 rounded-2xl border border-white/8 bg-white/2 hover:border-white/15 hover:bg-white/4 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-[10px] font-mono text-white/25 font-medium">0{i + 1}</span>
                <span className="text-xs font-kanit font-semibold text-white/50 tracking-[0.15em] uppercase group-hover:text-white/70 transition-colors">{cat.name}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map(item => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-lg border border-white/8 bg-white/3 text-xs font-kanit text-white/55 hover:text-white hover:border-white/20 hover:bg-white/6 transition-all cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
