import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, ShieldCheck } from 'lucide-react';

const KEY = 'smd-cookie-consent';

export default function CookieConsent() {
  const [choice, setChoice] = useState(() => localStorage.getItem(KEY));

  const decide = (value) => {
    localStorage.setItem(KEY, value);
    setChoice(value);
  };

  if (choice) return null;

  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-xl md:inset-x-6 md:bottom-6">
      <div className="pointer-events-auto relative overflow-hidden rounded-3xl border-2 border-[#FFD400] bg-black p-7 shadow-[0_0_60px_rgba(255,212,0,.25)] md:p-9">
        <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#FFD400]/20 blur-[80px]" />

        <div className="relative flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#FFD400]">
            <Cookie size={24} className="text-black" />
          </div>
          <h2 className="font-heading text-xl font-black uppercase tracking-tight text-white md:text-2xl">Cookies Required</h2>
        </div>

        <p className="relative mt-5 text-sm leading-relaxed text-white/70 md:text-base">
          Before you continue, please review and choose your cookie preferences. We use cookies to run the site, improve your
          experience, and analyze traffic. See our{' '}
          <Link to="/legal" className="font-bold text-[#FFD400] underline underline-offset-2">cookie &amp; privacy terms</Link>.
        </p>

        <div className="relative mt-7 flex flex-col gap-3">
          <button
            onClick={() => decide('accepted')}
            className="flex w-full items-center justify-center gap-3 rounded-full bg-[#FFD400] px-7 py-4 font-bold text-black transition hover:bg-white"
          >
            Accept all cookies
          </button>
          <button
            onClick={() => decide('necessary')}
            className="flex w-full items-center justify-center gap-3 rounded-full border-2 border-[#FFD400] px-7 py-4 font-bold text-[#FFD400] transition hover:bg-[#FFD400]/10"
          >
            <ShieldCheck size={18} /> Accept only necessary
          </button>
          <button
            onClick={() => decide('rejected')}
            className="w-full rounded-full border border-white/25 px-7 py-4 font-bold text-white/70 transition hover:border-white/60 hover:text-white"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}