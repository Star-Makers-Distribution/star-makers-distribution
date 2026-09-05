import { useEffect, useState } from 'react';
import { Loader2, Mail, Users } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { formatDate } from '@/lib/blog';

export default function SubscribersPanel() {
  const [subscribers, setSubscribers] = useState(null);

  useEffect(() => {
    base44.entities.BlogSubscriber.list('-created_date', 500)
      .then(setSubscribers)
      .catch(() => setSubscribers([]));
  }, []);

  if (!subscribers) {
    return (
      <div className="mt-20 grid place-items-center">
        <Loader2 className="animate-spin text-[#FFD400]" size={28} />
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="rounded-3xl border border-white/10 bg-white/[.03] p-6 md:p-8">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#FFD400]">
            <Users size={18} className="text-black" />
          </span>
          <h2 className="text-xl font-black uppercase tracking-tight text-white">
            {subscribers.length} subscriber{subscribers.length === 1 ? '' : 's'}
          </h2>
        </div>

        {subscribers.length === 0 ? (
          <p className="mt-8 text-white/50">No subscribers yet. They'll appear here as readers subscribe.</p>
        ) : (
          <div className="mt-6 divide-y divide-white/10">
            {subscribers.map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-4 py-3.5">
                <span className="flex min-w-0 items-center gap-3 text-sm text-white/85">
                  <Mail size={14} className="shrink-0 text-[#FFD400]" />
                  <span className="truncate">{s.email}</span>
                </span>
                <span className="shrink-0 font-mono text-[11px] uppercase tracking-widest text-white/40">
                  {formatDate(s.created_date)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}