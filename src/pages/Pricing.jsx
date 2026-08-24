import { Check, ArrowUpRight } from 'lucide-react';

const includes = [
  'Unlimited music releases',
  'Unlimited artists',
  'Free playlist pitching',
  'Distribution to 450+ platforms',
  'Dedicated support',
  'All system functionality',
];

export default function Pricing() {
  return (
    <section className="relative min-h-screen overflow-hidden px-5 pt-32 pb-24 md:px-10">
      <div className="absolute inset-0 chart-grid opacity-40" />
      <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#E60000]/20 blur-[120px]" />

      <div className="relative mx-auto max-w-3xl text-center">
        <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">Pricing</span>
        <h1 className="mt-6 text-5xl font-black uppercase leading-[.9] tracking-[-.05em] md:text-7xl">
          One plan.<br /><span className="text-[#FFD400]">Everything in.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#A1A1A1]">
          No tiers, no hidden fees. A single flat rate unlocks the entire Star Makers platform for every artist and label.
        </p>
      </div>

      <div className="relative mx-auto mt-14 max-w-md">
        <div className="rounded-[2rem] border border-[#FFD400]/40 bg-white/[.05] p-8 backdrop-blur-xl md:p-10">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFD400]">Pro</span>
            <span className="rounded-full border border-[#E60000]/50 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#E60000]">Most popular</span>
          </div>

          <div className="mt-8 flex items-end gap-2">
            <span className="text-6xl font-black tracking-tight md:text-7xl">$0.8</span>
            <span className="mb-2 text-sm text-white/50">/month</span>
          </div>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-white/50">Billed annually</p>

          <a
            href="https://forms.zohopublic.com/starmakersdistribution/form/RequestanInvite/formperma/21gm4cP-QlLFxtOdOvtYGpBoQqMfxlKwt5yuAzALRME"
            target="_blank"
            rel="noreferrer"
            className="pulse-button mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-[#ff8400] px-7 py-4 font-bold text-black transition hover:bg-[#FFD400]"
          >
            Get started <ArrowUpRight size={18} />
          </a>

          <div className="mt-10 border-t border-white/10 pt-8">
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-[#FFD400]">What's included</p>
            <ul className="space-y-4">
              {includes.map((item) => (
                <li key={item} className="flex items-center gap-3 text-base text-white/85">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E60000]">
                    <Check size={14} className="text-white" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-white/40">
          Keep 80% of royalties. Retain 100% of your rights. Cancel anytime.
        </p>
      </div>
    </section>
  );
}