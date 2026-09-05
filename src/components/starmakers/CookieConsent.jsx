import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie } from 'lucide-react';

const KEY = 'smd-cookie-consent';

export default function CookieConsent() {
  const [accepted, setAccepted] = useState(() => localStorage.getItem(KEY) === 'accepted');

  const accept = () => {
    localStorage.setItem(KEY, 'accepted');
    setAccepted(true);
  };

  if (accepted) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-3xl rounded-2xl border border-[#FFD400]/40 bg-black/95 p-4 shadow-2xl backdrop-blur-xl md:inset-x-6 md:bottom-6 md:p-5">
      <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <Cookie size={22} className="mt-0.5 shrink-0 text-[#FFD400]" />
          <p className="text-sm leading-relaxed text-white/75">
            We use cookies to improve your experience and analyze traffic. By clicking <span className="font-bold text-white">Accept</span>, you agree to our{' '}
            <Link to="/legal" className="font-bold text-[#FFD400] underline underline-offset-2">cookie &amp; privacy terms</Link>.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <button
            onClick={accept}
            className="rounded-full bg-[#FFD400] px-6 py-2.5 text-sm font-bold text-black transition hover:bg-white"
          >
            Accept
          </button>
          <button
            onClick={accept}
            className="rounded-full border border-white/25 px-6 py-2.5 text-sm font-bold text-white/70 transition hover:border-white/60 hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}