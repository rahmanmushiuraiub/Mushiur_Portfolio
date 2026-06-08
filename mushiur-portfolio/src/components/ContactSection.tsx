import { useState } from 'react';
import { usePortfolio } from '../hooks/usePortfolio';
import { Mail, Phone, Github, Copy, Check, MapPin } from 'lucide-react';

export default function ContactSection() {
  const { profile } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.social.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-28 bg-[#080808]" style={{ scrollMarginTop: '80px' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <span className="text-xs font-kanit font-medium text-white/25 tracking-[0.3em] uppercase">07 — Contact</span>
          <h2 className="hero-heading font-kanit font-black text-4xl md:text-6xl mt-2 leading-tight">Get In Touch</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-white/60 font-kanit text-lg leading-relaxed mb-8"
               style={{ wordBreak: 'normal', overflowWrap: 'normal' }}>
              I'm currently open to internships, collaborations, and interesting projects.
              Whether you have a question or just want to say hi, my inbox is always open.
            </p>

            <div className="space-y-4">
              {/* Email */}
              <div className="flex items-center justify-between p-4 rounded-xl border border-white/8 bg-white/2 group hover:border-white/15 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                    <Mail size={15} className="text-white/50" />
                  </div>
                  <div>
                    <div className="text-xs font-kanit text-white/30 uppercase tracking-widest mb-0.5">Email</div>
                    <a href={`mailto:${profile.social.email}`} className="text-sm font-kanit text-white/70 hover:text-white transition-colors">
                      {profile.social.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={copyEmail}
                  className="p-2 rounded-lg hover:bg-white/8 text-white/30 hover:text-white transition-all"
                  aria-label="Copy email"
                >
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 p-4 rounded-xl border border-white/8 bg-white/2 hover:border-white/15 transition-all">
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  <Phone size={15} className="text-white/50" />
                </div>
                <div>
                  <div className="text-xs font-kanit text-white/30 uppercase tracking-widest mb-0.5">Phone</div>
                  <a href={`tel:${profile.social.phone}`} className="text-sm font-kanit text-white/70 hover:text-white transition-colors">
                    {profile.social.phone}
                  </a>
                </div>
              </div>

              {/* GitHub */}
              {profile.social.github && (
                <div className="flex items-center gap-3 p-4 rounded-xl border border-white/8 bg-white/2 hover:border-white/15 transition-all">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                    <Github size={15} className="text-white/50" />
                  </div>
                  <div>
                    <div className="text-xs font-kanit text-white/30 uppercase tracking-widest mb-0.5">GitHub</div>
                    <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="text-sm font-kanit text-white/70 hover:text-white transition-colors">
                      {profile.social.github.replace('https://', '')}
                    </a>
                  </div>
                </div>
              )}

              {/* Location */}
              <div className="flex items-center gap-3 p-4 rounded-xl border border-white/8 bg-white/2">
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  <MapPin size={15} className="text-white/50" />
                </div>
                <div>
                  <div className="text-xs font-kanit text-white/30 uppercase tracking-widest mb-0.5">Location</div>
                  <span className="text-sm font-kanit text-white/70">{profile.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA card */}
          <div className="p-8 rounded-2xl border border-white/10 bg-white/3">
            <div className="hero-heading font-kanit font-black text-3xl mb-3 leading-tight">Let's build<br/>something.</div>
            <p className="text-white/50 font-kanit text-sm leading-relaxed mb-6">
              Open to machine learning projects, web development roles, research collaborations, and robotics challenges.
            </p>
            <a
              href={`mailto:${profile.social.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-kanit font-semibold text-sm text-white border border-white/20 bg-white/8 hover:bg-white/15 hover:border-white/30 transition-all"
            >
              <Mail size={15} />
              Send a message
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
