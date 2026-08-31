import { Check, ArrowUpRight } from 'lucide-react';

const proIncludes = [
  'Unlimited music releases',
  'Unlimited artists',
  'Free playlist pitching',
  'Distribution to 450+ platforms',
  'Dedicated support',
  'All system functionality',
];

const selectIncludes = [
  'Everything in Pro',
  'Release strategy & planning',
  'Editorial playlist pitching',
  'Publishing administration',
  'Rights management & copyright protection',
  'Royalty reporting & statements',
  'Marketing solutions & campaigns',
  'Dedicated account manager',
  'Priority 24/7 artist support',
];

export default function Pricing() {
  return (
    <section className="relative min-h-screen overflow-hidden px-5 pt-32 pb-24 md:px-10">
      <div className="absolute inset-0 chart-grid opacity-40" />
      <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#FFD400]/20 blur-[120px]" />

      <div className="relative mx-auto max-w-3xl text-center">
        <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">Pricing</span>
        <h1 className="mt-6 text-3xl font-black uppercase leading-[.9] tracking-[-.05em] md:text-4xl">
          Two plans.<br /><span className="text-[#FFD400]">One platform.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#A1A1A1]">
          From a flat-rate all-access tier to a fully managed Select program, Star Makers gives every artist and label a clear path to global distribution.
        </p>
      </div>

      <div className="relative mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-2">
        {/* Pro plan */}
        <div className="flex flex-col rounded-[2rem] border border-[#FFD400]/40 bg-white/[.05] p-8 backdrop-blur-xl md:p-10">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFD400]">Pro</span>
            <span className="rounded-full border border-[#FFD400]/50 bg-[#FFD400] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-black">Most popular</span>
          </div>

          <div className="mt-8 flex items-end gap-2">
            <span className="text-5xl font-black tracking-tight md:text-6xl">$0.8</span>
            <span className="mb-2 text-sm text-white/50">/month</span>
          </div>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-white/50">Billed annually · Subscription required</p>

          <p className="mt-6 text-base leading-relaxed text-white/70">
            No tiers, no hidden fees. A single flat rate unlocks the entire Star Makers platform for every artist and label.
          </p>

          <a
            href="https://app.starmakersdistro.com/register"
            target="_blank"
            rel="noreferrer"
            className="pulse-button mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-[#FFD400] px-7 py-4 font-bold text-black transition hover:bg-white"
          >
            Get started <ArrowUpRight size={18} />
          </a>

          <p className="mt-5 text-sm text-white/55">Keep 80% of royalties. Retain 100% of your rights.</p>

          <div className="mt-10 border-t border-white/10 pt-8">
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-[#FFD400]">What's included</p>
            <ul className="space-y-4">
              {proIncludes.map((item) => (
                <li key={item} className="flex items-center gap-3 text-base text-white/85">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#FFD400]">
                    <Check size={14} className="text-black" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Star Makers Select plan */}
        <div className="relative flex flex-col overflow-hidden rounded-[2rem] border border-[#FFD400] bg-gradient-to-br from-[#FFD400]/[.12] via-white/[.04] to-transparent p-8 backdrop-blur-xl md:p-10">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#FFD400]/20 blur-[90px]" />
          <div className="relative flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFD400]">Star Makers Select</span>
            <span className="rounded-full border border-[#FFD400]/60 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#FFD400]">Fully managed</span>
          </div>

          <div className="relative mt-8 flex items-end gap-2">
            <span className="text-5xl font-black tracking-tight md:text-6xl">Custom</span>
          </div>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-white/50">Tailored to your catalog &amp; goals · Subscription required</p>

          <p className="relative mt-6 text-base leading-relaxed text-white/75">
            Star Makers Distribution is an Africa-based global music distribution and technology company built to empower independent artists, labels, and music businesses to turn their creativity into sustainable careers. We provide the technology, distribution infrastructure, marketing solutions, and industry support artists need to take their music beyond borders — from releasing music across 450+ platforms to release strategy, playlist pitching, publishing, rights management, royalty reporting, and artist support.
          </p>

          <a
            href="https://forms.zohopublic.com/starmakersdistribution/form/RequestanInvite/formperma/21gm4cP-QlLFxtOdOvtYGpBoQqMfxlKwt5yuAzALRME"
            target="_blank"
            rel="noreferrer"
            className="relative mt-8 flex w-full items-center justify-center gap-3 rounded-full border-2 border-[#FFD400] px-7 py-4 font-bold text-[#FFD400] transition hover:bg-[#FFD400] hover:text-black"
          >
            Request invite <ArrowUpRight size={18} />
          </a>

          <p className="relative mt-5 text-sm text-white/55">Keep 70% of royalties. Retain 100% of your rights.</p>

          <div className="relative mt-10 border-t border-white/10 pt-8">
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-[#FFD400]">What's included</p>
            <ul className="space-y-4">
              {selectIncludes.map((item) => (
                <li key={item} className="flex items-center gap-3 text-base text-white/85">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#FFD400]">
                    <Check size={14} className="text-black" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p className="relative mx-auto mt-10 max-w-5xl text-center text-sm text-white/40">
        Retain 100% of your rights.
      </p>
    </section>
  );
}