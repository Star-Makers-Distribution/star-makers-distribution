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
            <h2 className="mt-6 text-5xl font-black uppercase leading-[.86] tracking-[-.06em] md:text-7xl">Every metric.<br />One dashboard.</h2>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-black/65">
              Track releases, streams, revenue, royalties and distribution status across every store in real time. A single command center for your entire catalog—on mobile and desktop.
            </p>

            <ul className="mt-8 space-y-3">
              {stats.map((s) =>
              <li key={s.label} className="flex items-baseline justify-between border-b border-black/15 pb-3 hidden">
                  <span className="text-sm font-bold uppercase tracking-wide text-black/70">{s.label}</span>
                  <span className="flex items-baseline gap-2 hidden">
                    <span className="text-2xl font-black tracking-tight">{s.value}</span>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#E60000]">{s.sub}</span>
                  </span>
                </li>
              )}
            </ul>
          </div>
          <a
            href="https://dashboard.starmakersdistro.com/"
            target="_blank"
            rel="noreferrer"
            className="mt-10 flex w-fit items-center gap-4 rounded-full bg-black px-7 py-4 font-bold text-white transition hover:bg-[#E60000]">
            
            Open the dashboard <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="relative aspect-[4/3] rotate-1 overflow-hidden rounded-[2rem] border-4 border-black bg-black shadow-[14px_14px_0_#E60000]">
          <Image
            src="https://media.base44.com/images/public/6a8b7896579934157a739c62/79d77f381_EEC35410-4328-4940-9875-2A43F20BD5F3.PNG"
            alt="Star Makers Distribution dashboard preview on mobile and desktop"
            className="h-full w-full"
            fittingType="fit" />
          
        </div>
      </div>
    </section>);

}