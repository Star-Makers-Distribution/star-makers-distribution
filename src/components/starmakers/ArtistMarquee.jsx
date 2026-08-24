import { Image } from '@/components/ui/image';

const SHOT = 'https://media.base44.com/images/public/6a8b7896579934157a739c62';

const artists1 = [
  { name: 'Benzy', img: `${SHOT}/f77137be2_BENZY_WGT.JPG` },
  { name: 'Big Fearless', img: `${SHOT}/8dda7e5d8_BIGFEARLESS.JPEG` },
  { name: 'Big Khalid', img: `${SHOT}/e4545beb3_BIGKHALID.JPG` },
  { name: 'Jaywon', img: `${SHOT}/13e4d6edd_JAYWON.JPEG` },
  { name: 'Jenz', img: `${SHOT}/829c91053_JENZ.JPEG` },
  { name: 'Oritsefemi', img: `${SHOT}/ee12bc80f_ORITSEFEMI.JPEG` },
];

const artists2 = [
  { name: 'Rich Plug', img: `${SHOT}/bf225aa8c_RICHPLUG.JPEG` },
  { name: 'Rord Kelly', img: `${SHOT}/f9361a8ff_RORDKELLY.jpg` },
  { name: 'Sammie Cah', img: `${SHOT}/4131b84c1_SAMMIECAH.PNG` },
  { name: 'Smurlee', img: `${SHOT}/64634c6e2_SMURLEE.JPG` },
  { name: 'Tusure', img: `${SHOT}/9a8bfe0dc_TUSURE.JPEG` },
  { name: 'Yung Millz', img: `${SHOT}/57e503d8c_YUNGMILLZ.JPG` },
];

const Card = ({ a }) => (
  <div className="artist-chip group relative h-80 min-w-[230px] overflow-hidden rounded-3xl border border-white/15 bg-white/[.04] backdrop-blur-md transition hover:border-[#FFD400]">
    <Image src={a.img} alt={a.name} className="h-full w-full" fittingType="fill" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
      <span className="text-xl font-black uppercase tracking-tight text-white drop-shadow">{a.name}</span>
      <span className="font-mono text-[10px] uppercase tracking-widest text-[#FFD400]">Star Maker</span>
    </div>
  </div>
);

const Row = ({ items, reverse = false }) => (
  <div className="marquee-mask my-4 flex overflow-hidden">
    <div className={`flex min-w-max gap-5 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
      {[...items, ...items].map((a, i) => <Card key={`${a.name}-${i}`} a={a} />)}
    </div>
  </div>
);

export default function ArtistMarquee() {
  return (
    <section id="artists-marquee" className="relative py-24 md:py-32">
      <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-[#FFD400]/10 blur-[110px]" />
      <div className="relative mx-auto mb-12 max-w-6xl px-5 text-center">
        <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">The roster</span>
        <h2 className="mt-4 text-4xl font-black uppercase tracking-[-.04em] md:text-6xl">Stars in the making</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[#A1A1A1]">Independent artists from across the globe building their careers on Star Makers.</p>
      </div>
      <div className="rotate-[-1.5deg]">
        <Row items={artists1} />
        <Row items={artists2} reverse />
      </div>
    </section>
  );
}