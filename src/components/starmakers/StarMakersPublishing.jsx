import { Image } from '@/components/ui/image';
import { ShieldCheck, Globe2, Wallet, FileSignature, Send, Search, Flag, Banknote } from 'lucide-react';

const LOGO = 'https://media.base44.com/images/public/6a8b7896579934157a739c62/28062eb28_smp.png';

const proLogos = [
  { name: 'ASCAP', img: 'https://upload.wikimedia.org/wikipedia/commons/8/8d/ASCAP_logo.svg' },
  { name: 'BMI', img: 'https://upload.wikimedia.org/wikipedia/commons/d/d3/Broadcast_Music_Incorporated_Logo.svg' },
  { name: 'SESAC', img: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/SESAC_logo.svg' },
  { name: 'PRS for Music', img: 'https://upload.wikimedia.org/wikipedia/en/d/de/PRS_for_Music_logo.svg' },
  { name: 'SACEM', img: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/LOGO_SACEM_2025.svg' },
  { name: 'GEMA', img: 'https://upload.wikimedia.org/wikipedia/en/9/92/GEMA_logo.png' },
  { name: 'SOCAN', img: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/SOCAN_logo.svg' },
  { name: 'APRA AMCOS', img: 'https://upload.wikimedia.org/wikipedia/en/8/8e/APRA_AMCOS_logo.svg' },
  { name: 'JASRAC', img: 'https://upload.wikimedia.org/wikipedia/commons/9/98/JASRAC_logo.svg' },
  { name: 'SIAE', img: 'https://upload.wikimedia.org/wikipedia/commons/3/33/SIAE_-_Nuovo_logo.svg' },
  { name: 'Buma / Stemra', img: 'https://upload.wikimedia.org/wikipedia/commons/9/92/BumaStemra_Logo.svg' },
  { name: 'The MLC', img: 'https://upload.wikimedia.org/wikipedia/commons/3/31/The_MLC_Mechanical_Licensing_Collective_Logo.svg' },
  { name: 'SoundExchange', img: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/SoundExchange_logo.svg' },
  { name: 'LyricFind', img: 'https://upload.wikimedia.org/wikipedia/commons/3/33/LyricFind_logo.png' },
  { name: 'Musixmatch', img: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Musixmatch_horizontal_logo_on_white.svg' },
  { name: 'COSON', img: 'https://media.base44.com/images/public/6a8b7896579934157a739c62/27601c709_copyright_society_of_nigeria_coson__cover.jpeg' },
];

// GMR (Global Music Rights) has no freely-hosted official logo — rendered as a text plate.
const proText = ['GMR'];

const benefits = [
  { Icon: ShieldCheck, title: 'Keep 100% of your publishing rights' },
  { Icon: Globe2, title: 'Global Work Registration' },
  { Icon: Wallet, title: 'Get paid your performance & mechanical royalties' },
];

const steps = [
  {
    n: '01',
    title: 'Sign the Publishing Agreement',
    desc: 'A publishing agreement will be sent to you for review and signature — this legally binds us together and gives us the rights to register your release on your behalf.',
    Icon: FileSignature,
  },
  {
    n: '02',
    title: 'Send us your release & splits information',
    desc: 'Send us information about your release such as the artist name, UPC code and ISRC code, and also send us the split information.',
    Icon: Send,
  },
  {
    n: '03',
    title: 'We review your releases',
    desc: 'Our team of experts in music publishing will review your release information within 24 hours (Monday – Friday).',
    Icon: Search,
  },
  {
    n: '04',
    title: 'Worldwide Registration',
    desc: 'After the review, we will register your release in over 190 countries with all the Performance Rights Organizations (PROs) and the Mechanical Licensing Collectives (The MLC).',
    Icon: Flag,
  },
  {
    n: '05',
    title: 'Get Paid!',
    desc: 'You get paid when your music is performed live, played on TVs and radios, used in films, streamed or downloaded.',
    Icon: Banknote,
  },
];

export default function StarMakersPublishing() {
  return (
    <section id="publishing" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-40">
      <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-[#FFC400]/12 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl">
        {/* Logo + headline */}
        <div className="flex flex-col items-center text-center">
          <Image src={LOGO} alt="Star Makers Publishing" className="w-56 md:w-72" fittingType="fit" />
          <h2 className="mt-8 max-w-4xl text-4xl font-black uppercase leading-[.95] tracking-[-.04em] md:text-6xl">
            Global Publishing Administration for <span className="bg-gradient-to-r from-[#F37320] via-[#FFC400] to-[#FFF200] bg-clip-text text-transparent">Writers & Composers</span> Worldwide
          </h2>
        </div>

        {/* Benefits */}
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[.04] p-6 backdrop-blur-md">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#F37320] to-[#FFC400] text-black">
                <b.Icon size={22} />
              </span>
              <p className="text-base font-bold leading-snug">{b.title}</p>
            </div>
          ))}
        </div>

        {/* Floating PROs */}
        <div className="mt-16">
          <span className="block text-center font-mono text-xs uppercase tracking-[.3em] text-[#FFC400]">Registered with PROs worldwide</span>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            {proLogos.map((p, i) => (
              <div
                key={p.name}
                className="animate-float grid h-14 w-32 place-items-center rounded-xl border border-white/15 bg-white p-2 transition hover:border-[#FFC400] hover:-translate-y-1"
                style={{ animationDelay: `${(i % 6) * 0.5}s`, animationDuration: `${5 + (i % 4)}s` }}
              >
                <Image src={p.img} alt={`${p.name} logo`} className="h-full w-full object-contain" fittingType="fit" />
              </div>
            ))}
            {proText.map((p, i) => (
              <div
                key={p}
                className="animate-float grid h-14 w-32 place-items-center rounded-xl border border-white/15 bg-white px-2 transition hover:border-[#FFC400] hover:-translate-y-1"
                style={{ animationDelay: `${(i % 6) * 0.5}s`, animationDuration: `${5 + (i % 4)}s` }}
              >
                <span className="text-center text-sm font-black uppercase tracking-tight text-black">{p}</span>
              </div>
            ))}
            <span className="animate-float grid h-14 w-44 place-items-center rounded-xl border border-[#FFC400]/40 bg-white/[.04] px-4 backdrop-blur-md" style={{ animationDelay: '1s', animationDuration: '6s' }}>
              <span className="text-sm font-black uppercase tracking-tight text-[#FFC400]">and many more</span>
            </span>
          </div>
        </div>

        {/* How it works */}
        <div className="mt-24">
          <div className="mb-12 text-center">
            <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFC400]">The process</span>
            <h3 className="mt-4 text-4xl font-black uppercase tracking-[-.04em] md:text-6xl">How it works</h3>
          </div>

          <div className="grid gap-5 md:grid-cols-5">
            {steps.map((s, i) => (
              <div key={s.n} className="group relative rounded-2xl border border-white/15 bg-white/[.04] p-6 backdrop-blur-md transition hover:border-[#FFC400]">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#F37320] to-[#FFC400] text-black">
                    <s.Icon size={22} />
                  </span>
                  <span className="font-mono text-2xl font-black text-white/20 transition group-hover:text-[#FFC400]/40">{s.n}</span>
                </div>
                <h4 className="mt-5 text-base font-black uppercase leading-tight tracking-tight">{s.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1]">{s.desc}</p>
                {i < steps.length - 1 && (
                  <span className="absolute -right-3 top-1/2 hidden h-px w-6 -translate-y-1/2 bg-gradient-to-r from-[#FFC400]/60 to-transparent md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}