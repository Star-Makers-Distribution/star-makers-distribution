import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { Shield, Sparkles, FileCheck2, Link2, UserCircle, Split, LifeBuoy, Library } from 'lucide-react';
import FeatureBackground3D from '@/components/starmakers/FeatureBackground3D';
import Magnet from '@/components/starmakers/Magnet';

const reveal = (delay = 0, y = 30) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '60px' },
  transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] },
});

const SHOT = 'https://media.base44.com/images/public/6a8b7896579934157a739c62';
const features = [
{
  id: 'release',
  title: 'Smart Release Creation',
  tag: 'CATALOG',
  desc: 'A simple, advanced release system with pre-orders, insta-gratification and back-catalog onboarding—without losing a single stream.',
  bullets: ['Pre-order & insta-gratification', 'Audio and video delivery', 'Back-catalog ingestion', 'Approval in 24–48 hours'],
  img: `${SHOT}/07adcb862_FullSizeRender.jpeg`,
  Icon: Sparkles
},
{
  id: 'rights',
  title: 'RightsEngine',
  tag: 'RIGHTS ENGINE',
  desc: 'Track royalties, performance and trends across all platforms with transparent financial reporting and worldwide payouts.',
  bullets: ['Total, net & pending royalties', 'Royalty-over-time charts', 'By release, platform & territory', 'Wallet balance & withdrawals'],
  img: `${SHOT}/ae8c544b1_ABDC4D57-284F-4B40-B3DB-5F9018EF9798.jpeg`,
  Icon: Shield
},
{
  id: 'copyright',
  title: 'Copyright Check & Protection',
  tag: 'RIGHTS MANAGER',
  desc: 'Automated copyright, AI-music and fingerprint scans run on every release—catching matches before they cost you.',
  bullets: ['Fingerprint scanning', 'AI-music detection', 'Copyright claim tracking', 'Clear / Match / Failed status'],
  img: `${SHOT}/b4f7f82a5_Screenshot2026-08-23at41936PM.png`,
  Icon: FileCheck2
},
{
  id: 'artist',
  title: 'Artist Profiles',
  tag: 'CATALOG',
  desc: 'A dedicated home for every artist—metrics, releases, royalties, collaborators and analytics in one clean profile.',
  bullets: ['Total streams & lifetime revenue', 'Per-artist release list', 'Royalty & collaborator tabs', 'Country & member-since context'],
  img: `${SHOT}/c9c859955_Screenshot2026-08-23at45832PM.png`,
  Icon: UserCircle
},
{
  id: 'catalog',
  title: 'Catalog Management System',
  tag: 'CATALOG',
  desc: 'Manage both old and new catalogs on the go. Grid or list views, status tracking and one-click edits keep everything organized.',
  bullets: ['Grid & list views', 'Draft, submitted, live & failed states', 'Search by title, artist, label or UPC', 'Ingest back catalogs without losing streams'],
  img: `${SHOT}/fb6e6bd68_Screenshot2026-08-23at45753PM.png`,
  Icon: Library
},
{
  id: 'starlinks',
  title: 'StarLinks',
  tag: 'MARKETING',
  desc: 'Smart presave and release links that route fans to the right store in their region and capture pre-release momentum.',
  bullets: ['Presave campaigns', 'One smart link per release', 'Auto region routing', 'Click & conversion analytics'],
  img: `${SHOT}/01c9c0502_FeatureforTrackScanning.png`,
  Icon: Link2
},
{
  id: 'splits',
  title: 'Royalty Splits',
  tag: 'RIGHTS ENGINE',
  desc: 'Automate payouts to collaborators with percentage splits. Keep 80% of your royalties while retaining 100% of your rights.',
  bullets: ['Add unlimited collaborators', 'Master rights split configuration', 'Auto 100% share validation', 'Save drafts per release'],
  img: `${SHOT}/ab898b347_Screenshot2026-08-23at45646PM.png`,
  Icon: Split
},
{
  id: 'support',
  title: 'Support Ticketing',
  tag: 'SUPPORT',
  desc: 'Phone, WhatsApp, live chat and a dedicated account manager—an average one-hour response when you need help.',
  bullets: ['Ticket tracking & status pills', 'Knowledge base & announcements', '24/7 support, ~1h 45m response', 'Live chat & WhatsApp'],
  img: `${SHOT}/75e63c1b4_D3FB681C-5113-4729-B517-3423A0329ECE.jpeg`,
  Icon: LifeBuoy
}];


export default function FeatureExplorer() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const f = features[active];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % features.length), 1000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section
      id="features"
      className="relative px-5 py-28 md:px-10 md:py-40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl">
        <motion.div className="mb-14 max-w-3xl" {...reveal(0, 30)}>
          <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">The platform</span>
          <h2 className="mt-5 text-3xl font-black uppercase leading-[.9] tracking-[-.05em] md:text-4xl">One dashboard.<br />Every tool you need.</h2>
          <p className="mt-6 text-lg leading-relaxed text-[#A1A1A1]">From your first upload to your first million streams, Star Makers equips you with the same tools the majors use.</p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
          {/* Feature list */}
          <div className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {features.map((feat, i) =>
            <Magnet key={feat.id} strength={0.25} className="shrink-0 lg:w-full">
              <button
                onClick={() => setActive(i)}
                className={`flex w-full items-center gap-3 rounded-2xl border px-5 py-4 text-left transition ${i === active ? 'border-[#FFD400] bg-[#FFD400] text-black' : 'border-white/15 bg-white/[.04] text-white hover:border-white/40'}`}>
                <feat.Icon size={20} className={i === active ? 'text-black' : 'text-[#FFD400]'} />
                <span className="text-sm font-bold lg:text-base">{feat.title}</span>
              </button>
            </Magnet>
            )}
          </div>

          {/* Active feature detail */}
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[.02] p-5 backdrop-blur-xl md:p-9">
            <FeatureBackground3D featureId={f.id} />
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative z-10"
            >
            <div className="mb-7 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-[#FFD400]">{f.tag}</span>
              <div className="flex items-center gap-2 text-sm text-white/40"><span className="font-mono">{String(active + 1).padStart(2, '0')}</span><span>/</span><span className="font-mono">{String(features.length).padStart(2, '0')}</span></div>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
              {/* Screenshot */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-black/40">
                {f.img ?
                <Image src={f.img} alt={`${f.title} dashboard`} className="block h-full w-full" fittingType="fit" /> :

                <div className="flex aspect-[4/3] flex-col items-center justify-center gap-4 p-8 text-center">
                    <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#FFD400]"><f.Icon size={28} className="text-black" /></div>
                    <p className="text-sm text-white/40">Live preview coming soon</p>
                  </div>
                }
              </div>

              {/* Details */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="mb-4 flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-xl bg-[#FFD400]"><f.Icon size={20} className="text-black" /></div><h3 className="text-2xl font-black uppercase tracking-tight">{f.title}</h3></div>
                  <p className="mb-6 leading-relaxed text-white/65">{f.desc}</p>
                  <ul className="space-y-3">{f.bullets.map((b) => <li key={b} className="flex items-center gap-3 text-sm text-white/80"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFD400]" />{b}</li>)}</ul>
                </div>
                <Magnet strength={0.3} className="mt-8 inline-block w-fit">
                  <a href="https://app.starmakersdistro.com/register" target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-3 rounded-full border border-white/25 px-6 py-3 text-sm font-bold transition hover:bg-[#FFD400] hover:text-black hover:border-[#FFD400]">Get access →</a>
                </Magnet>
              </div>
            </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>);

}