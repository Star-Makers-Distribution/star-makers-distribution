import { ArrowUpRight, Instagram, Youtube, MapPin } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { Link } from 'react-router-dom';

const policies = [
  { label: 'Terms of Use', to: '/legal#terms' },
  { label: 'Cookies Policy', to: '/legal#cookies' },
  { label: 'Copyright Policy', to: '/legal#copyright' },
  { label: 'Anti-Fraud Policy', to: '/legal#anti-fraud' },
  { label: 'Privacy Policy', to: '/legal#privacy' },
];

export default function FinalCTA() {
  return (
    <footer className="relative min-h-[85vh] overflow-hidden px-5 pb-8 pt-24 text-white md:px-10">
      <Image
        src="https://media.base44.com/images/public/6a8b7896579934157a739c62/79d77f381_EEC35410-4328-4940-9875-2A43F20BD5F3.PNG"
        alt="Abstract global music distribution light network"
        className="absolute inset-0 h-full w-full opacity-15 mix-blend-screen"
        fittingType="fill"
      />
      <div className="relative mx-auto flex min-h-[62vh] max-w-7xl flex-col justify-between">
        {/* Hero CTA */}
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-[.3em]">Your next release starts here</span>
          <h2 className="mt-5 text-[20vw] font-black uppercase leading-[.72] tracking-[-.09em] text-[#ffd500] md:text-[13rem]">
            Start<br />now.
          </h2>
        </div>
        <div className="grid items-end gap-10 border-t border-white/30 pt-7 md:grid-cols-2">
          <div>
            <p className="max-w-md text-xl font-semibold text-[#ffd500]">
              Keep 80% of your royalties and retain 100% of your rights—with a team invested in your growth.
            </p>
            <a
              href="https://forms.zohopublic.com/starmakersdistribution/form/RequestanInvite/formperma/21gm4cP-QlLFxtOdOvtYGpBoQqMfxlKwt5yuAzALRME"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-5 rounded-full bg-black px-8 py-4 font-bold text-white"
            >
              Sign Up Now! <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6 md:justify-end">
            <a href="https://starmakersdistro.tawk.help/" target="_blank" rel="noreferrer" className="font-bold text-white underline underline-offset-4 hover:text-[#FFD400]">Support</a>
            <a aria-label="Instagram" href="https://www.instagram.com/starmakersdistro/" target="_blank" rel="noreferrer" className="text-white hover:text-[#FFD400]"><Instagram /></a>
            <a aria-label="YouTube" href="https://www.youtube.com/channel/UC48W_23m98tUF_C1MtsoTbQ" target="_blank" rel="noreferrer" className="text-white hover:text-[#FFD400]"><Youtube /></a>
          </div>
        </div>

        {/* Footer bar: location, copyright, policies */}
        <div className="mt-14 border-t border-white/30 pt-8">
          <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
            {/* Location + copyright */}
            <div>
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-1 shrink-0 text-[#E60000]" />
                <div>
                  <span className="font-mono text-xs uppercase tracking-[.3em] text-white/60">Company location</span>
                  <p className="mt-2 text-lg font-bold leading-snug text-white">
                    Star Makers Distribution<br />
                    Lagos, Nigeria
                  </p>
                  <p className="mt-1 text-sm text-white/60">Africa-based · global music distribution</p>
                </div>
              </div>
              <p className="mt-6 font-mono text-xs text-white/70">
                © {new Date().getFullYear()} Star Makers Distribution. All rights reserved.
              </p>
            </div>

            {/* Policy links */}
            <nav className="md:justify-self-end">
              <span className="font-mono text-xs uppercase tracking-[.3em] text-white/60">Legal & policies</span>
              <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-1">
                {policies.map((p) => (
                  <li key={p.label}>
                    <Link
                      to={p.to}
                      className="text-sm font-bold text-white underline underline-offset-4 transition hover:text-[#FFD400]"
                    >
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}