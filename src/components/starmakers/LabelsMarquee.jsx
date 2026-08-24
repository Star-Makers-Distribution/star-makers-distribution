import { Image } from '@/components/ui/image';

const SHOT = 'https://media.base44.com/images/public/6a8b7896579934157a739c62';

const labels = [
{ name: 'Ethical Records', img: `${SHOT}/862af2b45_ethical.jpg` },
{ name: 'GBC Entertainment', img: `${SHOT}/6dd9bb099_gbc.jpg` },
{ name: 'Wavy Click', img: `${SHOT}/32fb468bf_wavy.jpg` },
{ name: 'MSN Gang', img: `${SHOT}/fc7655504_msn.jpg` },
{ name: 'Next World Music', img: `${SHOT}/1864512cb_nextworld.jpg` },
{ name: 'Jamawap', img: `${SHOT}/07da504e7_jama.webp` },
{ name: 'JENZ HUB', img: `${SHOT}/f308762a1_images.png` },
{ name: 'NaijaIloaded', img: `${SHOT}/d87d9d812_NAIJAILOADEDPNG2.png` }];


export default function LabelsMarquee() {
  return (
    <section id="labels" className="relative py-24 md:py-32">
      <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-[#E60000]/10 blur-[110px]" />
      <div className="relative mx-auto mb-12 max-w-6xl px-5 text-center">
        <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">Trusted by the Giants</span>
        <h2 className="mt-4 text-4xl font-black uppercase tracking-[-.04em] md:text-6xl">Some of the Labels we Powered</h2>
      </div>

      <div className="marquee-mask flex overflow-hidden">
        <div className="flex min-w-max gap-5 animate-marquee">
          {[...labels, ...labels, ...labels].map((l, i) =>
          <div
            key={`${l.name}-${i}`}
            className="group flex h-28 min-w-[260px] items-center justify-center gap-5 rounded-3xl border border-white/15 bg-white/[.04] px-8 backdrop-blur-md transition hover:border-[#FFD400] hover:bg-white/10">
            
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/95">
                <Image src={l.img} alt={`${l.name} logo`} className="h-12 w-12" fittingType="fit" />
              </span>
              <span className="text-lg font-black uppercase tracking-tight text-white transition group-hover:text-[#FFD400]">{l.name}</span>
            </div>
          )}
        </div>
      </div>
    </section>);

}