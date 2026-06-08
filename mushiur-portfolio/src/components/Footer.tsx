import { usePortfolio } from '../hooks/usePortfolio';
import SocialLinks from './SocialLinks';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Awards', href: '#awards' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const { profile } = usePortfolio();

  return (
    <footer className="border-t border-white/5 bg-[#080808] pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="hero-heading font-kanit font-black text-3xl mb-2">{profile.shortName}</div>
            <div className="text-white/40 font-kanit text-sm mb-1">{profile.role}</div>
            <div className="text-white/25 font-kanit text-xs mb-5 tracking-widest uppercase">{profile.location}</div>
            <p className="text-white/35 font-kanit text-xs leading-relaxed italic">
              "{profile.tagline.slice(0, 80)}…"
            </p>
          </div>

          {/* Navigate */}
          <div>
            <div className="text-xs font-kanit font-semibold text-white/25 tracking-[0.2em] uppercase mb-5">Navigate</div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {navLinks.map(l => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-sm font-kanit text-white/45 hover:text-white transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Reach out */}
          <div>
            <div className="text-xs font-kanit font-semibold text-white/25 tracking-[0.2em] uppercase mb-5">Reach Out</div>
            <div className="space-y-2 mb-5">
              <a href={`mailto:${profile.social.email}`} className="block text-sm font-kanit text-white/45 hover:text-white transition-colors truncate">
                {profile.social.email}
              </a>
              <a href={`tel:${profile.social.phone}`} className="block text-sm font-kanit text-white/45 hover:text-white transition-colors">
                {profile.social.phone}
              </a>
            </div>
            <SocialLinks social={profile.social} />
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs font-kanit text-white/20">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </span>
          <span className="text-xs font-kanit text-white/15">
            Built with React · TypeScript · Tailwind CSS
          </span>
        </div>
      </div>
    </footer>
  );
}
