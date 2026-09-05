import { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function SubscribeForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null); // 'done' | 'error'
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus('error');
      return;
    }
    setBusy(true);
    try {
      await base44.entities.BlogSubscriber.create({ email: value });
      setStatus('done');
      setEmail('');
    } catch {
      setStatus('error');
    }
    setBusy(false);
  };

  return (
    <div className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-[#FFD400]/40 bg-white/[.04] p-7 text-center backdrop-blur-xl md:p-10">
      <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#FFD400]/15 blur-[80px]" />
      <div className="relative">
        <Mail size={22} className="text-[#FFD400]" />
        <h3 className="mt-3 font-heading text-xl uppercase tracking-tight text-white md:text-2xl">
          Get new posts <span className="text-[#FFD400]">in your inbox</span>
        </h3>
        <p className="mt-2 text-sm text-white/55">Music distribution, royalties, and marketing insights. No spam, ever.</p>
        {status === 'done' ? (
          <p className="mt-6 inline-flex items-center gap-2 font-bold text-[#FFD400]">
            <CheckCircle2 size={18} /> You're subscribed — see you in your inbox.
          </p>
        ) : (
          <form onSubmit={submit} className="relative mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setStatus(null); }}
              placeholder="your@email.com"
              className="flex-1 rounded-full border border-white/15 bg-black/50 px-6 py-3.5 text-white placeholder:text-white/35 focus:border-[#FFD400] focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-[#FFD400] px-8 py-3.5 font-bold text-black transition hover:bg-white disabled:opacity-60"
            >
              {busy ? 'Subscribing…' : 'Subscribe'}
            </button>
          </form>
        )}
        {status === 'error' && (
          <p className="mt-3 text-sm font-semibold text-red-400">Please enter a valid email address and try again.</p>
        )}
      </div>
    </div>
  );
}