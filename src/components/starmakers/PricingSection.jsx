import { Check, ArrowUpRight } from 'lucide-react';

const features = [
  'Unlimited releases',
  'Unlimited artists',
  'Free playlist pitching',
  '450+ platforms',
  'RightsEngine',
  'Copyright Check',
  'Royalty analytics',
  'Splits & statements',
  'Wallet & payouts',
  'StarLinks',
  'Fast Distribution',
  'ISRC & UPC tools',
  'Full platform access',
  'Support',
];

export default function PricingSection() {
  return (
    <section id="pricing" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="absolute -top-20 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#E60000]/15 blur-[120px]" />
      <div className="relative mx-auto max-w-3xl text-center">
        <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">Pricing</span>
        <h2 className="mt-6 text-5xl font-black uppercase leading-[.9] tracking-[-.05em] md:text-7xl">
          One plan.<br /><span className="text-[#FFD400]">Everything in.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#A1A1A1]">
          No tiers, no hidden fees. A single flat rate unlocks the entire Star Makers platform for every artist and label.
        </p>
      </div>

      <div className="relative mx-auto mt-14 max-w-lg">
        <div className="rounded-[2rem] border border-[#FFD400]/40 bg-white/[.05] p-8 backdrop-blur-xl md:p-10">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFD400]">Pro</span>
            <span className="rounded-full border border-[#E60000]/50 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#E60000]">All access</span>
          </div>

          <div className="mt-8 flex items-end gap-2">
            <span className="text-6xl font-black tracking-tight md:text-7xl">$0.80</span>
            <span className="mb-2 text-sm text-white/50">/month</span>
          </div>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-white/50">$10 billed annually</p>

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
            <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {features.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-white/85">
                  <Check size={15} className="shrink-0 text-[#FFD400]" />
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