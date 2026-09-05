import { useEffect, useState } from 'react';
import { Globe2, Link2, Loader2, RefreshCw } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { base44 } from '@/api/base44Client';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayLabel = (yyyymmdd) => {
  const month = MONTHS[parseInt(yyyymmdd.slice(4, 6), 10) - 1];
  const day = parseInt(yyyymmdd.slice(6, 8), 10);
  return `${month} ${day}`;
};

export default function AnalyticsPanel() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async (propertyId) => {
    setLoading(true);
    setError('');
    try {
      const res = await base44.functions.invoke('fetchBlogAnalytics', propertyId ? { propertyId } : {});
      setData(res.data);
    } catch (e) {
      setError(e?.response?.data?.error || 'Could not load analytics.');
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return (
      <div className="mt-20 grid place-items-center">
        <Loader2 className="animate-spin text-[#FFD400]" size={28} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-8 rounded-3xl border border-red-500/30 bg-red-500/10 p-10 text-center">
        <p className="text-sm text-white/70">{error}</p>
        <button
          onClick={() => load()}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FFD400] px-6 py-2.5 text-sm font-bold text-black transition hover:bg-white"
        >
          <RefreshCw size={14} /> Retry
        </button>
      </div>
    );
  }

  if (!data?.properties?.length) {
    return (
      <div className="mt-8 rounded-3xl border border-white/10 bg-white/[.03] p-14 text-center">
        <p className="text-white/50">No Google Analytics properties found in the connected account.</p>
      </div>
    );
  }

  const { summary = {}, daily = [], topPages = [], sources = [], countries = [] } = data;
  const chartData = daily.map((d) => ({
    day: dayLabel(d.date),
    sessions: d.sessions,
    pageviews: d.pageviews,
  }));
  const maxSource = Math.max(1, ...sources.map((s) => s.sessions));

  return (
    <div className="mt-8 space-y-6">
      {data.properties.length > 1 && (
        <select
          value={data.propertyId}
          onChange={(e) => load(e.target.value)}
          className="w-full max-w-sm rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm text-white outline-none focus:border-[#FFD400]/60"
        >
          {data.properties.map((p) => (
            <option key={p.id} value={p.id} className="bg-[#0A0A0A] text-white">
              {p.displayName || p.id} {p.account ? `· ${p.account}` : ''}
            </option>
          ))}
        </select>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Sessions', value: summary.sessions },
          { label: 'Visitors', value: summary.users },
          { label: 'Page views', value: summary.pageviews },
        ].map((stat) => (
          <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/[.03] p-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">{stat.label}</p>
            <p className="mt-3 text-4xl font-black tracking-tight text-white">
              {(stat.value ?? 0).toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/[.03] p-6 md:p-8">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">Last 28 days</p>
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFD400" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#FFD400" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,.07)" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fill: 'rgba(255,255,255,.4)', fontSize: 11 }}
                tickLine={false}
                axisLine={{ stroke: 'rgba(255,255,255,.1)' }}
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{ fill: 'rgba(255,255,255,.4)', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                width={48}
              />
              <Tooltip
                contentStyle={{
                  background: '#0A0A0A',
                  border: '1px solid rgba(255,212,0,.4)',
                  borderRadius: '0.75rem',
                  fontSize: 12,
                }}
                labelStyle={{ color: 'rgba(255,255,255,.6)' }}
              />
              <Area type="monotone" dataKey="sessions" stroke="#FFD400" strokeWidth={2} fill="url(#gold)" />
              <Area type="monotone" dataKey="pageviews" stroke="rgba(255,255,255,.45)" strokeWidth={1.5} fill="transparent" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex gap-6 font-mono text-[11px] uppercase tracking-widest text-white/40">
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#FFD400]" /> Sessions</span>
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-white/45" /> Page views</span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/[.03] p-6 md:p-8">
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">
            <Link2 size={13} /> Top blog pages
          </p>
          {topPages.length === 0 ? (
            <p className="mt-6 text-white/50">No blog page views in this period yet.</p>
          ) : (
            <div className="mt-5 space-y-3">
              {topPages.map((p) => (
                <div key={p.path} className="flex items-center justify-between gap-4 text-sm">
                  <span className="truncate text-white/80">{p.path}</span>
                  <span className="shrink-0 font-mono text-xs text-white/50">{p.views.toLocaleString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-white/[.03] p-6 md:p-8">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">Traffic sources</p>
            {sources.length === 0 ? (
              <p className="mt-6 text-white/50">No traffic in this period yet.</p>
            ) : (
              <div className="mt-5 space-y-4">
                {sources.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/80">{s.name}</span>
                      <span className="font-mono text-xs text-white/50">{s.sessions.toLocaleString()}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-[#FFD400]" style={{ width: `${(s.sessions / maxSource) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[.03] p-6 md:p-8">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">
              <Globe2 size={13} /> Top countries
            </p>
            {countries.length === 0 ? (
              <p className="mt-6 text-white/50">No traffic in this period yet.</p>
            ) : (
              <div className="mt-5 space-y-3">
                {countries.map((c) => (
                  <div key={c.name} className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-white/80">{c.name}</span>
                    <span className="shrink-0 font-mono text-xs text-white/50">{c.sessions.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}