import { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '../hooks/usePortfolio';
import SocialLinks from './SocialLinks';
import { MapPin } from 'lucide-react';

export default function HeroSection() {
  const { profile } = usePortfolio();
  const avatarRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#080808]"
      style={{ scrollMarginTop: '80px' }}
    >
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(100,105,115,0.08),transparent)]" />

      <div
        className={`relative z-10 flex flex-col items-center text-center px-6 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {/* Role pill */}
        <div className="mb-8 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <span className="text-xs font-kanit font-medium text-white/50 tracking-[0.2em] uppercase">{profile.role}</span>
        </div>

        {/* Avatar */}
        <div
          ref={avatarRef}
          className="relative mb-6 w-40 h-40 md:w-52 md:h-52"
          style={{
            transform: `translate(${mousePos.x * 8}px, ${mousePos.y * 6}px)`,
            transition: 'transform 0.3s ease-out',
          }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#646973] to-[#BBCCD7] opacity-20 blur-xl scale-110" />
          <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/10 shadow-2xl">
            <img
              src="/avatar.png"
              alt={profile.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                const el = e.currentTarget as HTMLImageElement;
                el.style.display = 'none';
                const parent = el.parentElement!;
                parent.innerHTML = `<div class="w-full h-full bg-gradient-to-br from-[#646973] to-[#2a2d35] flex items-center justify-center text-5xl font-kanit font-bold text-white/80">M</div>`;
              }}
            />
          </div>
          {/* Online indicator */}
          <div className="absolute bottom-3 right-3 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#080808] shadow-lg shadow-emerald-400/50" />
        </div>

        {/* Name */}
        <h1
          className="hero-heading font-kanit font-black leading-none mb-4"
          style={{ fontSize: 'clamp(3rem, 12vw, 10rem)', whiteSpace: 'nowrap' }}
        >
          {profile.shortName}
        </h1>

        {/* Tagline */}
        <div className="max-w-2xl mb-2">
          <p className="text-sm md:text-base text-white/40 font-kanit font-light italic leading-relaxed"
             style={{ wordBreak: 'normal', overflowWrap: 'normal' }}>
            "{profile.tagline}"
          </p>
          <p className="text-xs text-white/25 font-kanit mt-1 tracking-widest uppercase">{profile.taglineAuthor}</p>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 mb-8 text-white/30 text-xs font-kanit font-medium tracking-widest uppercase">
          <MapPin size={12} />
          {profile.location}
        </div>

        {/* Social links */}
        <SocialLinks social={profile.social} />

        {/* Scroll cue */}
        <div className="mt-16 flex flex-col items-center gap-2 text-white/20">
          <span className="text-xs font-kanit tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
        </div>
      </div>
    </section>
  );
}
