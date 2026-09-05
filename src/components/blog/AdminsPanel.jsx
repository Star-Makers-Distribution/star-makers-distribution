import { useEffect, useState } from 'react';
import { Loader2, Mail, ShieldCheck, UserPlus } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function AdminsPanel() {
  const [admins, setAdmins] = useState(null);
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const load = () => {
    base44.entities.User.filter({ role: 'admin' })
      .then(setAdmins)
      .catch(() => setAdmins([]));
  };

  useEffect(() => {
    load();
  }, []);

  const invite = async (e) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) return;
    setBusy(true);
    setNote('');
    setError('');
    try {
      await base44.users.inviteUser(value, 'admin');
      setNote(`Invitation sent to ${value}. They'll set their password when they accept.`);
      setEmail('');
      load();
    } catch (err) {
      setError(err?.message || 'Could not send the invitation.');
    }
    setBusy(false);
  };

  return (
    <div className="mt-8 max-w-2xl">
      {error && (
        <p className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}
      {note && (
        <p className="mb-4 rounded-xl border border-[#FFD400]/40 bg-[#FFD400]/10 px-4 py-3 text-sm text-[#FFD400]">
          {note}
        </p>
      )}

      <div className="rounded-3xl border border-white/10 bg-white/[.03] p-6 md:p-8">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">Invite admin</p>
        <p className="mt-2 text-sm text-white/50">
          Admins receive an email invitation and set their own password when they accept. They can then
          manage posts, subscribers, and settings.
        </p>

        <form onSubmit={invite} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Mail size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full rounded-xl border border-white/10 bg-white/[.04] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#FFD400]/60"
            />
          </div>
          <button
            type="submit"
            disabled={busy || !email.trim()}
            className="flex items-center justify-center gap-2 rounded-full bg-[#FFD400] px-6 py-3 text-sm font-bold text-black transition hover:bg-white disabled:opacity-50"
          >
            {busy ? <Loader2 size={15} className="animate-spin" /> : <UserPlus size={15} />}
            Invite
          </button>
        </form>
      </div>

      <div className="mt-6 rounded-3xl border border-white/10 bg-white/[.03] p-6 md:p-8">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">Current admins</p>
        {!admins ? (
          <div className="mt-8 grid place-items-center">
            <Loader2 className="animate-spin text-[#FFD400]" size={24} />
          </div>
        ) : (
          <div className="mt-4 divide-y divide-white/10">
            {admins.map((admin) => (
              <div key={admin.id} className="flex items-center gap-3 py-3.5">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#FFD400]/40 bg-[#FFD400]/10 text-[#FFD400]">
                  <ShieldCheck size={15} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm text-white/85">{admin.full_name || 'Unnamed admin'}</p>
                  <p className="truncate font-mono text-[11px] uppercase tracking-widest text-white/40">
                    {admin.email}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}