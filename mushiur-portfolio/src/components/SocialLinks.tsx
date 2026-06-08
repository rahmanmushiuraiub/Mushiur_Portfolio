import { Github, Mail, Phone, Linkedin, Globe } from 'lucide-react';
import type { Social } from '../types/portfolio';

interface Props {
  social: Social;
  className?: string;
}

export default function SocialLinks({ social, className = '' }: Props) {
  const links = [
    { href: social.github, icon: <Github size={16} />, label: 'GitHub' },
    { href: social.linkedin, icon: <Linkedin size={16} />, label: 'LinkedIn' },
    { href: `mailto:${social.email}`, icon: <Mail size={16} />, label: 'Email', show: !!social.email },
    { href: `tel:${social.phone}`, icon: <Phone size={16} />, label: 'Phone', show: !!social.phone },
    { href: social.website, icon: <Globe size={16} />, label: 'Website' },
  ].filter(l => l.href && l.href.trim() !== '');

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {links.map(l => (
        <a
          key={l.label}
          href={l.href}
          target={l.href.startsWith('http') ? '_blank' : undefined}
          rel="noopener noreferrer"
          aria-label={l.label}
          className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-200 text-xs font-kanit font-medium"
        >
          {l.icon}
          <span className="hidden sm:inline">{l.label}</span>
        </a>
      ))}
    </div>
  );
}
