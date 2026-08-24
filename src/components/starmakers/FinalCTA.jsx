import { ArrowUpRight, Instagram, Youtube, MapPin, Mail, Globe, Star } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { Link } from 'react-router-dom';

const policies = [
  { label: 'Terms of Use', to: '/legal#terms' },
  { label: 'Cookies Policy', to: '/legal#cookies' },
  { label: 'Copyright Policy', to: '/legal#copyright' },
  { label: 'Anti-Fraud Policy', to: '/legal#anti-fraud' },
  { label: 'Privacy Policy', to: '/legal#privacy' },
];

const exploreLinks = [
  { label: 'Home', to: '/#top' },
  { label: 'Platforms', to: '/#platforms' },
  { label: 'Marketing', to: '/#marketing' },
  { label: 'Services', to: '/#services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Stores', to: '/stores' },
];

export default function FinalCTA() {
  return (
    <footer className="relative overflow-hidden bg-[#080808] text-white">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="https://media.base44.com/images/public/6a8b7896579934157a739c62/79d77f381_EEC35410-4328-4940-9875-2A43F20BD5F3.PNG"
          alt=""
          className="absolute inset-0 h-full w-full opacity-10 mix-blend-screen"
          fittingType="fill"
        />
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#E60000]/20 blur-[140px]" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-[#FFD400]/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-24 md:px-10 md:pt-32">
        {/* Hero CTA */}
        <div className="relative">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[.3em] text-white/60">
            <Star size={14} className="text-[#FFD400]" />
            Your next release starts here
          </div>
          <h2 className="mt-5 text-[22vw] font-black uppercase leading-[.7] tracking-[-.09em] text-white md:text-[13rem]">
            Start
            <br />
            <span className="text-[#FFD400]">now.</span>
          </h2>

          <div className="mt-8 flex flex-col gap-5 border-t border-white/15 pt-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-xl font-semibold leading-snug text-white/85 md:text-2xl">
              Keep <span className="text-[#FFD400]">80%</span> of your royalties and retain{' '}
              <span className="text-[#FFD400]">100%</span> of your rights — with a team invested in your growth.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://app.starmakersdistro.com/register"
                target="_blank"
                rel="noreferrer"
                className="pulse-button inline-flex items-center gap-3 rounded-full bg-[#FFD400] px-8 py-4 font-bold uppercase tracking-tight text-black transition hover:bg-white"
              >
                Sign Up Now! <ArrowUpRight size={18} />
              </a>
              <a
                href="https://app.starmakersdistro.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 font-bold uppercase tracking-tight text-white transition hover:border-[#FFD400] hover:text-[#FFD400]"
              >
                Login
              </a>
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="mt-20 grid gap-12 border-t border-white/15 pt-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand + location */}
          <div>
            <Image
              src="https://media.base44.com/images/public/user_6a8b788e6597efd0af2291b7/cc353b339_a51f10eb8__.PNG"
              alt="Star Makers Distribution"
              className="h-14 w-28 object-contain"
              fittingType="fit"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Africa-based music distribution and technology platform helping independent artists and labels reach global audiences, keep more royalties, and retain their rights.
            </p>
            <div className="mt-6 flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[#E60000]" />
              <div>
                <p className="text-sm font-bold leading-snug">Star Makers Distribution</p>
                <p className="text-sm text-white/55">Lagos, Nigeria</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Globe size={18} className="shrink-0 text-[#FFD400]" />
              <p className="text-sm text-white/55">Global distribution · 450+ stores</p>
            </div>
          </div>

          {/* Explore */}
          <nav>
            <span className="font-mono text-xs uppercase tracking-[.3em] text-white/50">Explore</span>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm font-semibold text-white/80 transition hover:translate-x-1 hover:text-[#FFD400] inline-block">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav>
            <span className="font-mono text-xs uppercase tracking-[.3em] text-white/50">Legal & policies</span>
            <ul className="mt-5 space-y-3">
              {policies.map((p) => (
                <li key={p.label}>
                  <Link to={p.to} className="text-sm font-semibold text-white/80 transition hover:translate-x-1 hover:text-[#FFD400] inline-block">
                    {p.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href="https://starmakersdistro.tawk.help/" target="_blank" rel="noreferrer" className="text-sm font-semibold text-white/80 transition hover:translate-x-1 hover:text-[#FFD400] inline-block">
                  Support Center
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/15 pt-8 md:flex-row">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="mailto:support@starmakersdistro.com" className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-[#FFD400]">
              <Mail size={15} /> support@starmakersdistro.com
            </a>
            <a href="mailto:marketing@starmakersdistro.com" className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-[#FFD400]">
              <Mail size={15} /> marketing@starmakersdistro.com
            </a>
            <p className="font-mono text-xs text-white/40">
              © {new Date().getFullYear()} Star Makers Distribution. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a aria-label="Instagram" href="https://www.instagram.com/starmakersdistro/" target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition hover:border-[#FFD400] hover:bg-[#FFD400] hover:text-black">
              <Instagram size={17} />
            </a>
            <a aria-label="YouTube" href="https://www.youtube.com/channel/UC48W_23m98tUF_C1MtsoTbQ" target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition hover:border-[#FFD400] hover:bg-[#FFD400] hover:text-black">
              <Youtube size={17} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}