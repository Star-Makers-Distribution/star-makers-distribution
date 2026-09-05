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
      <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#FFD400]/20 blur-[90px]" />
      {status === 'done' ? (
        <div className="relative flex flex-col items-center gap-3 py-4">
          <CheckCircle2 size={36} className="text-[#FFD400]" />
          <p className="text-lg font-bold text-white">You're on the list.</p>
          <p className="text-sm text-white/60">We'll email you when new stories drop.</p>
        </div>
      ) : (
        <>
          <div className="relative flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[.3em] text-[#FFD400]">
            <Mail size={13} /> Newsletter
          </div>
          <h3 className="relative mt-3 text-xl font-black uppercase tracking-tight text-white md:text-2xl">
            Get the latest, first.
          </h3>
          <p className="relative mt-2 text-sm text-white/60">
            Release tips, royalty insights and industry news — straight to your inbox.
          </p>
          <form onSubmit={submit} className="relative mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setStatus(null); }}
              placeholder="you@email.com"
              className="flex-1 rounded-full border border-white/15 bg-black/40 px-5 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#FFD400]"
            />
            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-[#FFD400] px-6 py-3 text-sm font-bold uppercase tracking-widest text-black transition hover:bg-white disabled:opacity-60"
            >
              {busy ? 'Joining…' : 'Subscribe'}
            </button>
          </form>
          {status === 'error' && (
            <p className="relative mt-3 font-mono text-xs uppercase tracking-widest text-red-400">
              Please enter a valid email address.
            </p>
          )}
        </>
      )}
    </div>
  );
}