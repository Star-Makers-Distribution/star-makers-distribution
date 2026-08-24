import { useMemo, useState } from 'react';
import { Search, ArrowUpRight } from 'lucide-react';
import { popularStores, storesByLetter } from '@/data/stores';

export default function Stores() {
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  const filteredPopular = useMemo(
    () => popularStores.filter((n) => n.toLowerCase().includes(q)),
    [q]
  );

  const filteredLetters = useMemo(
    () =>
      storesByLetter
        .map((group) => ({
          ...group,
          names: group.names.filter((n) => n.toLowerCase().includes(q)),
        }))
        .filter((group) => group.names.length > 0),
    [q]
  );

  const resultCount = filteredPopular.length + filteredLetters.reduce((s, g) => s + g.names.length, 0);

  return (
    <main className="relative min-h-screen bg-black px-5 pb-24 pt-28 text-white md:px-10 md:pb-32 md:pt-36">
      <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#E60000]/15 blur-[120px]" />
      <div className="absolute right-10 top-40 h-64 w-64 rounded-full bg-[#FFD400]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">The streaming nebula</span>
          <h1 className="mt-5 text-5xl font-black uppercase leading-[.86] tracking-[-.06em] md:text-8xl">
            Stores &amp; Platforms
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[#A1A1A1] md:text-xl">
            Deliver your music to 450+ stores and streaming platforms worldwide.
          </p>
        </div>

        {/* Search */}
        <div className="mt-10 flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[.04] px-6 py-4 backdrop-blur-md focus-within:border-[#FFD400]">
          <Search size={22} className="shrink-0 text-[#FFD400]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 450+ partners..."
            className="w-full bg-transparent text-lg font-bold text-white placeholder:text-white/40 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="shrink-0 font-mono text-xs uppercase tracking-widest text-white/50 hover:text-[#FFD400]"
            >
              Clear
            </button>
          )}
        </div>

        <p className="mt-4 font-mono text-xs uppercase tracking-[.2em] text-white/50">
          {q ? `${resultCount} result${resultCount === 1 ? '' : 's'} for “${query}”` : `${popularStores.length} popular · ${storesByLetter.reduce((s, g) => s + g.names.length, 0)} total partners`}
        </p>

        {/* Most popular */}
        {!q || filteredPopular.length > 0 ? (
          <section className="mt-12">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E60000] text-xs font-black text-white">★</span>
              <h2 className="text-2xl font-black uppercase tracking-tight md:text-3xl">Most Popular</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {filteredPopular.map((name) => (
                <div
                  key={name}
                  className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[.04] px-5 py-4 backdrop-blur-md transition hover:border-[#FFD400] hover:bg-[#FFD400] hover:text-black"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/95 text-black">
                    <span className="text-sm font-black">{name.charAt(0)}</span>
                  </span>
                  <span className="text-sm font-black uppercase tracking-tight">{name}</span>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Alphabetical directory */}
        <section className="mt-16">
          <h2 className="mb-8 text-2xl font-black uppercase tracking-tight md:text-3xl">Full Directory</h2>

          {/* Letter quick-nav */}
          <div className="mb-10 flex flex-wrap gap-2">
            {filteredLetters.map((group) => (
              <a
                key={group.letter}
                href={`#letter-${group.letter}`}
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/[.04] font-mono text-sm font-bold transition hover:border-[#FFD400] hover:bg-[#FFD400] hover:text-black"
              >
                {group.letter}
              </a>
            ))}
          </div>

          <div className="space-y-12">
            {filteredLetters.map((group) => (
              <div key={group.letter} id={`letter-${group.letter}`} className="scroll-mt-28">
                <div className="mb-5 flex items-baseline gap-4 border-b border-white/15 pb-3">
                  <span className="text-4xl font-black text-[#FFD400] md:text-5xl">{group.letter}</span>
                  <span className="font-mono text-xs uppercase tracking-[.2em] text-white/50">{group.names.length}</span>
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {group.names.map((name) => (
                    <span
                      key={name}
                      className="flex items-center gap-2 border-b border-white/5 py-2 text-sm font-semibold text-white/85 transition hover:text-[#FFD400]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E60000]" />
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {filteredLetters.length === 0 && (
            <p className="mt-10 text-center text-lg text-white/50">No partners match “{query}”.</p>
          )}
        </section>

        {/* CTA */}
        <div className="mt-20 flex flex-col items-start gap-6 rounded-[2rem] border border-[#FFD400]/30 bg-gradient-to-r from-[#FFD400]/10 via-[#E60000]/10 to-[#FFD400]/10 p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <h3 className="text-3xl font-black uppercase leading-[.95] tracking-tight md:text-5xl">
              Ready to reach them all?
            </h3>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-white/80">
              One upload, worldwide delivery. Start distributing your music to 450+ stores today.
            </p>
          </div>
          <a
            href="https://app.starmakersdistro.com/register"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#FFD400] px-8 py-4 font-bold text-black transition hover:bg-white"
          >
            Start distributing <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </main>
  );
}