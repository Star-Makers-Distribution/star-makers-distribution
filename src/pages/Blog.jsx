import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Image } from '@/components/ui/image';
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
        p.title?.toLowerCase().includes(q) ||
        p.excerpt?.toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [posts, query, category]);

  const featured = category === 'All' && !query.trim() ? filtered[0] : null;
  const rest = featured ? filtered.slice(1) : filtered;

  return (
    <section className="relative min-h-screen bg-black px-5 pb-24 pt-32 md:px-10">
      <div className="absolute inset-0 chart-grid opacity-30" />
      <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#FFD400]/15 blur-[130px]" />

      <div className="relative mx-auto max-w-3xl text-center">
        <a href="#top" aria-label="Star Makers home" className="mx-auto mb-6 block w-fit">
          <Image
            src="https://media.base44.com/images/public/user_6a8b788e6597efd0af2291b7/cc353b339_a51f10eb8__.PNG"
            alt="Star Makers Distribution"
            className="h-14 w-28 object-contain"
            fittingType="fit"
          />
        </a>
        <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">Star Makers Blog</span>
        <h1 className="mt-6 text-3xl font-black uppercase leading-[.9] tracking-[-.05em] text-white md:text-4xl">
          Stories for the <span className="text-[#FFD400]">independent.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#A1A1A1]">
          Release strategy, royalty knowledge and industry insight — built for artists and labels going global.
        </p>
      </div>

      {/* Search + categories */}
      <div className="relative mx-auto mt-10 flex max-w-5xl flex-col items-center gap-5">
        <div className="relative w-full max-w-md">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            className="w-full rounded-full border border-white/15 bg-white/[.04] py-3 pl-11 pr-5 text-sm text-white placeholder:text-white/35 outline-none backdrop-blur transition focus:border-[#FFD400]"
          />
        </div>
        {categories.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-widest transition ${
                  category === c
                    ? 'bg-[#FFD400] text-black'
                    : 'border border-white/15 text-white/60 hover:border-[#FFD400]/60 hover:text-[#FFD400]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Posts */}
      <div className="relative mx-auto mt-12 max-w-5xl">
        {posts === null ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-[#FFD400]" />
          </div>
        ) : filtered.length === 0 ? (
          <p className="py-20 text-center font-mono text-sm uppercase tracking-widest text-white/40">
            No articles found.
          </p>
        ) : (
          <>
            {featured && <div className="mb-6"><BlogCard post={featured} featured /></div>}
            {rest.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((p) => (
                  <BlogCard key={p.id} post={p} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <div className="relative mt-20">
        <SubscribeForm />
      </div>
    </section>
  );
}