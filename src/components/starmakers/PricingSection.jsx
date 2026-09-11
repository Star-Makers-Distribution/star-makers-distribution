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
  'Support'];

const selectIncludes = [
  'Free global music distribution',
  'Priority playlist pitching',
  'Dedicated 24/7 label manager',
  'Hands-on artist & label support',
  'Priority release & delivery support',
  'Strategic release guidance',
  'Marketing & campaign support',
  'Advanced royalty & analytics tools',
  '70/30 royalty split — you keep 70%',
  'Limited spots. Curated artists. Premium support',
];

export default function PricingSection() {
  return (
    <section id="pricing" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="absolute -top-20 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#FFD400]/15 blur-[120px]" />
      <div className="relative mx-auto max-w-3xl text-center">
        <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">Pricing</span>
        <h2 className="mt-6 text-3xl font-black uppercase leading-[.9] tracking-[-.05em] md:text-4xl">
          Two plans.<br /><span className="text-[#FFD400]">One platform.</span>
        </h2>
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
            <span className="text-5xl font-black tracking-tight md:text-6xl">$0.80</span>
            <span className="mb-2 text-sm text-white/50">/month</span>
          </div>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-white/50">$10 billed annually · Subscription required</p>

          <a
            href="https://app.starmakersdistro.com/register" target="_blank" rel="noreferrer"
            target="_blank"
            rel="noreferrer"
            className="pulse-button mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-[#FFD400] px-7 py-4 font-bold text-black transition hover:bg-white">
            Get started <ArrowUpRight size={18} />
          </a>

          <p className="mt-5 text-sm text-white/55">Keep 80% of royalties. Retain 100% of your rights.</p>

          <div className="mt-10 border-t border-white/10 pt-8">
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-[#FFD400]">What's included</p>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {features.map((item) =>
              <li key={item} className="flex items-center gap-2.5 text-sm text-white/85">
                  <Check size={15} className="shrink-0 text-[#FFD400]" />
                  {item}
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Star Makers Select plan */}
        <div className="relative flex flex-col overflow-hidden rounded-[2rem] border border-[#FFD400] bg-gradient-to-br from-[#FFD400]/[.12] via-white/[.04] to-transparent p-8 backdrop-blur-xl md:p-10">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#FFD400]/20 blur-[90px]" />
          <div className="relative flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFD400]">Star Makers Select</span>
            <span className="rounded-full border border-[#FFD400]/60 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#FFD400]">Curated</span>
          </div>

          <div className="relative mt-8 flex items-end gap-2">
            <span className="text-5xl font-black tracking-tight md:text-6xl">Select Program</span>
          </div>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-white/50">Tailored to your catalog &amp; goals</p>

          <p className="relative mt-6 text-lg font-bold leading-snug text-white">For artists and labels selected for more.</p>
          <p className="relative mt-3 inline-flex w-fit rounded-full border border-[#FFD400]/40 bg-[#FFD400]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">50K+ monthly listeners? You may qualify for SELECT.</p>

          <a
            href="https://forms.zohopublic.com/starmakersdistribution/form/RequestanInvite/formperma/21gm4cP-QlLFxtOdOvtYGpBoQqMfxlKwt5yuAzALRME"
            target="_blank"
            rel="noreferrer"
            className="relative mt-8 flex w-full items-center justify-center gap-3 rounded-full border-2 border-[#FFD400] px-7 py-4 font-bold text-[#FFD400] transition hover:bg-[#FFD400] hover:text-black">
            Request invite <ArrowUpRight size={18} />
          </a>

          <p className="relative mt-5 text-sm font-bold text-white/70">You make the music. We help take it further.</p>

          <div className="relative mt-10 border-t border-white/10 pt-8">
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-[#FFD400]">What's included</p>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {selectIncludes.map((item) =>
              <li key={item} className="flex items-center gap-2.5 text-sm text-white/85">
                  <Check size={15} className="shrink-0 text-[#FFD400]" />
                  {item}
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      <p className="relative mx-auto mt-10 max-w-5xl text-center text-sm text-white/40">Retain 100% of your rights.</p>
    </section>);

}
