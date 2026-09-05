import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import BlogCard from '@/components/blog/BlogCard';
import SubscribeForm from '@/components/blog/SubscribeForm';

export default function Blog() {
  const [posts, setPosts] = useState(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    base44.entities.BlogPost.list('-published_date', 50)
      .then((all) => setPosts(all.filter((p) => p.status === 'published')))
      .catch(() => setPosts([]));
  }, []);

  const categories = useMemo(
    () => (posts ? ['All', ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean)))] : []),
    [posts]
  );

  const filtered = useMemo(() => {
    if (!posts) return [];
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.excerpt || '').toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [posts, query, category]);

  const featured = !query.trim() && category === 'All' ? filtered[0] : null;
  const rest = featured ? filtered.slice(1) : filtered;

  return (
    <main className="relative min-h-screen bg-black px-5 pb-24 pt-28 text-white md:px-10 md:pb-32 md:pt-36">
      <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#FFD400]/15 blur-[120px]" />
      <div className="absolute right-10 top-40 h-64 w-64 rounded-full bg-[#FFD400]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">Star Makers Blog</span>
          <h1 className="mt-5 text-4xl font-black uppercase leading-[.86] tracking-[-.06em] md:text-5xl">
            Insights for <span className="text-[#FFD400]">independent artists</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[#A1A1A1] md:text-xl">
            Distribution, royalties, marketing, and industry know-how — straight from the team behind Africa's No. 1 music distribution platform.
          </p>
        </div>

        {/* Search + categories */}
        <div className="mt-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex w-full items-center gap-4 rounded-2xl border border-white/15 bg-white/[.04] px-6 py-4 backdrop-blur-md focus-within:border-[#FFD400] lg:max-w-md">
            <Search size={20} className="shrink-0 text-[#FFD400]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search posts..."
              className="w-full bg-transparent text-base font-bold text-white placeholder:text-white/40 focus:outline-none"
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
          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-widest transition ${
                    category === c
                      ? 'bg-[#FFD400] text-black'
                      : 'border border-white/20 text-white/60 hover:border-[#FFD400] hover:text-[#FFD400]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        {posts === null ? (
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse rounded-3xl border border-white/10 bg-white/[.03]">
                <div className="aspect-video w-full rounded-t-3xl bg-white/[.06]" />
                <div className="space-y-3 p-6">
                  <div className="h-4 w-24 rounded bg-white/[.06]" />
                  <div className="h-6 w-3/4 rounded bg-white/[.06]" />
                  <div className="h-4 w-full rounded bg-white/[.06]" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-14 rounded-3xl border border-white/10 bg-white/[.03] p-14 text-center">
            <p className="font-heading text-xl uppercase tracking-tight text-white/70">No posts found</p>
            <p className="mt-2 text-sm text-white/40">Try a different search or category.</p>
          </div>
        ) : (
          <>
            {featured && (
              <div className="mt-14">
                <BlogCard post={featured} featured />
              </div>
            )}
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <BlogCard key={p.id} post={p} />
              ))}
            </div>
          </>
        )}

        {/* Subscribe */}
        <div className="mt-20">
          <SubscribeForm />
        </div>
      </div>
    </main>
  );
}