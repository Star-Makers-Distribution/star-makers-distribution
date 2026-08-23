import { useState } from 'react';
import { Image } from '@/components/ui/image';
import { Shield, BarChart3, Sparkles, FileCheck2, Link2, UserCircle, Split, LifeBuoy } from 'lucide-react';

const features = [
  {
    id: 'release',
    title: 'Smart Release Creation',
    tag: 'CATALOG',
    desc: 'A simple, advanced release system with pre-orders, insta-gratification and back-catalog onboarding—without losing a single stream.',
    bullets: ['Pre-order & insta-gratification', 'Audio and video delivery', 'Back-catalog ingestion', 'Approval in 24–48 hours'],
    img: 'https://media.base44.com/images/public/6a8b7896579934157a739c62/2b1249395_Screenshot2026-08-23at41800PM.png',
    Icon: Sparkles
  },
  {
    id: 'rights',
    title: 'RightsEngine',
    tag: 'RIGHTS ENGINE',
    desc: 'Manage your earnings, wallet and withdrawals in one place with transparent financial reporting and worldwide payouts.',
    bullets: ['Gross, net & pending revenue', 'Bank transfer worldwide', 'Withdrawable balance', 'PayPal · Payoneer · Crypto'],
    img: 'https://media.base44.com/images/public/6a8b7896579934157a739c62/5320dc5bb_Screenshot2026-08-23at41926PM.png',
    Icon: Shield
  },
  {
    id: 'copyright',
    title: 'Copyright Check & Protection',
    tag: 'RIGHTS MANAGER',
    desc: 'Automated copyright, AI-music and fingerprint scans run on every release—catching matches before they cost you.',
    bullets: ['Fingerprint scanning', 'AI-music detection', 'Copyright claim tracking', 'Clear / Match / Failed status'],
    img: 'https://media.base44.com/images/public/6a8b7896579934157a739c62/04bd8b07b_Screenshot2026-08-23at41936PM.png',
    Icon: FileCheck2
  },
  {
    id: 'artist',
    title: 'Artist Profiles',
    tag: 'CATALOG',
    desc: 'A dedicated home for every artist—metrics, releases, royalties, collaborators and analytics in one clean profile.',
    bullets: ['Total streams & lifetime revenue', 'Per-artist release list', 'Royalty & collaborator tabs', 'Country & member-since context'],
    img: 'https://media.base44.com/images/public/6a8b7896579934157a739c62/24a8125fb_Screenshot2026-08-23at41836PM.png',
    Icon: UserCircle
  },
  {
    id: 'data',
    title: 'Data Engine',
    tag: 'STREAMS & ANALYTICS',
    desc: 'Real-time streams and analytics filtered by artist, label, territory and DSP for deep insight into your audience.',
    bullets: ['Top artists & labels', 'Territory heat-maps', 'DSP-level breakdown', 'Listener growth trends'],
    img: 'https://media.base44.com/images/public/6a8b7896579934157a739c62/e403671c8_Screenshot2026-08-17at125405PM.png',
    Icon: BarChart3
  },
  {
    id: 'starlinks',
    title: 'StarLinks',
    tag: 'MARKETING',
    desc: 'Smart presave and release links that route fans to the right store in their region and capture pre-release momentum.',
    bullets: ['Presave campaigns', 'One smart link per release', 'Auto region routing', 'Click & conversion analytics'],
    img: 'https://media.base44.com/images/public/6a8b7896579934157a739c62/481c7099c_generated_image.png',
    Icon: Link2
  },
  {
    id: 'splits',
    title: 'Royalty Splits',
    tag: 'RIGHTS ENGINE',
    desc: 'Automate payouts to collaborators. Keep 80% of your royalties while retaining 100% of your rights.',
    bullets: ['Collaborator splits', 'Automatic share calculation', 'Transparent quarterly reports', '100% rights retention'],
    img: 'https://media.base44.com/images/public/6a8b7896579934157a739c62/766ce3f79_generated_image.png',
    Icon: Split
  },
  {
    id: 'support',
    title: 'Support Ticketing',
    tag: 'SUPPORT',
    desc: 'Phone, WhatsApp, live chat and a dedicated account manager—an average one-hour response when you need help.',
    bullets: ['Live chat & WhatsApp', 'Dedicated account manager', '1-hour average response', 'Release success guidance'],
    img: 'https://media.base44.com/images/public/6a8b7896579934157a739c62/308f99ac3_generated_image.png',
    Icon: LifeBuoy
  }
];

export default function FeatureExplorer() {
  const [active, setActive] = useState(0);
  const f = features[active];
  return (
    <section id="features" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">The platform</span>
          <h2 className="mt-5 text-5xl font-black uppercase leading-[.9] tracking-[-.05em] md:text-7xl">One dashboard.<br/>Every tool you need.</h2>
          <p className="mt-6 text-lg leading-relaxed text-[#A1A1A1]">From your first upload to your first million streams, Star Makers equips you with the same tools the majors use.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
          {/* Feature list */}
          <div className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {features.map((feat, i) => (
              <button
                key={feat.id}
                onClick={() => setActive(i)}
                className={`flex shrink-0 items-center gap-3 rounded-2xl border px-5 py-4 text-left transition lg:w-full ${i === active ? 'border-[#FFD400] bg-[#FFD400] text-black' : 'border-white/15 bg-white/[.04] text-white hover:border-white/40'}`}
              >
                <feat.Icon size={20} className={i === active ? 'text-black' : 'text-[#FFD400]'} />
                <span className="text-sm font-bold lg:text-base">{feat.title}</span>
              </button>
            ))}
          </div>

          {/* Active feature detail */}
          <div className="rounded-[2rem] border border-white/15 bg-white/[.04] p-5 backdrop-blur-xl md:p-9">
            <div className="mb-7 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-[#FFD400]">{f.tag}</span>
              <div className="flex items-center gap-2 text-sm text-white/40"><span className="font-mono">{String(active+1).padStart(2,'0')}</span><span>/</span><span className="font-mono">{String(features.length).padStart(2,'0')}</span></div>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
              {/* Screenshot */}
              <div className="overflow-hidden rounded-xl border border-white/10 bg-black/40">
                {f.img ? (
                  <Image src={f.img} alt={`${f.title} dashboard`} className="w-full" fittingType="fit" />
                ) : (
                  <div className="flex aspect-[4/3] flex-col items-center justify-center gap-4 p-8 text-center">
                    <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#E60000]"><f.Icon size={28} className="text-white" /></div>
                    <p className="text-sm text-white/40">Live preview coming soon</p>
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="mb-4 flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-xl bg-[#E60000]"><f.Icon size={20} className="text-white" /></div><h3 className="text-2xl font-black uppercase tracking-tight">{f.title}</h3></div>
                  <p className="mb-6 leading-relaxed text-white/65">{f.desc}</p>
                  <ul className="space-y-3">{f.bullets.map(b => <li key={b} className="flex items-center gap-3 text-sm text-white/80"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFD400]" />{b}</li>)}</ul>
                </div>
                <a href="https://forms.zohopublic.com/starmakersdistribution/form/RequestanInvite/formperma/21gm4cP-QlLFxtOdOvtYGpBoQqMfxlKwt5yuAzALRME" target="_blank" rel="noreferrer" className="mt-8 inline-flex w-fit items-center gap-3 rounded-full border border-white/25 px-6 py-3 text-sm font-bold transition hover:bg-[#FFD400] hover:text-black hover:border-[#FFD400]">Get access →</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}