import { Image } from '@/components/ui/image';
import { ArrowUpRight } from 'lucide-react';

const stats = [
{ label: 'Total Releases', value: '24', sub: '+12 this month' },
{ label: 'Streams This Month', value: '128.5K', sub: '+18.7%' },
{ label: 'Revenue Generated', value: '$4,892.45', sub: '+26.4%' },
{ label: 'Pending Royalties', value: '$1,245.30', sub: 'Updated just now' }];


export default function DashboardPreview() {
  return (
    <section id="dashboard" className="bg-[#FFD400] px-5 py-24 text-black md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div className="flex flex-col justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-[.3em]">Your command center</span>
            <h2 className="mt-6 text-3xl font-black uppercase leading-[.86] tracking-[-.06em] md:text-4xl">Every metric.<br />One dashboard.</h2>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-black/65">One technology platform. Everything your music business needs.

From distribution and release management to royalties, analytics, rights, playlist pitching, publishing, and artist support — Star Makers brings your entire music business together in one powerful platform.
Create. Distribute. Manage. Grow. All in one place.</p>

            <ul className="mt-8 space-y-3">
              {stats.map((s) => <li key={s.label} className="flex items-baseline justify-between border-b border-black/15 pb-3 hidden">
                  <span className="text-sm font-bold uppercase tracking-wide text-black/70">{s.label}</span>
                  <span className="flex items-baseline gap-2 hidden">
                    <span className="text-2xl font-black tracking-tight">{s.value}</span>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-black">{s.sub}</span>
                  </span>
                </li>
              )}
            </ul>
          </div>
          <a
<<<<<<< HEAD
            href="https://dashboard.starmakersdistro.com/"
            target="_blank"
            rel="noreferrer"
=======
            href="/login"
>>>>>>> 658d0a3 (Migrate to standalone Amplify app)
            className="mt-10 flex w-fit items-center gap-4 rounded-full bg-black px-7 py-4 font-bold text-white transition hover:bg-black/80">

            Open the dashboard <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="relative aspect-[4/3] rotate-1 overflow-hidden rounded-[2rem] border-4 border-black bg-black shadow-[14px_14px_0_#000]">
          <div className="pointer-events-none absolute inset-0 z-0 opacity-70" style={{ background: 'radial-gradient(120% 120% at 50% 0%, rgba(0,0,0,.28), transparent 60%)' }} />
          {[...Array(7)].map((_, i) =>
          <span
            key={i}
            className="pointer-events-none absolute block rounded-full bg-[#FFD400]"
            style={{
              top: `${8 + i * 11}%`,
              left: `${6 + i * 13 % 80}%`,
              width: i % 2 ? '6px' : '4px',
              height: i % 2 ? '6px' : '4px',
              boxShadow: '0 0 10px 2px rgba(255,212,0,.8), 0 0 22px 4px rgba(255,212,0,.45)',
              transform: `rotate(${20 + i * 4}deg)`
            }}>
            
              <span className="absolute -right-3 top-1/2 h-px w-5 -translate-y-1/2 bg-gradient-to-l from-[#FFD400] to-transparent" />
            </span>
          )}
          <div className="relative z-10 h-full w-full">
            <Image
              src="/assets/79d77f381_EEC35410-4328-4940-9875-2A43F20BD5F3.PNG"
              alt="Star Makers Distribution dashboard preview on mobile and desktop"
              className="h-full w-full"
              fittingType="fit" />
          </div>
          
        </div>
      </div>
    </section>);

}
