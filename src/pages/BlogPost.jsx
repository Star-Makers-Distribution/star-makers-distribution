import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Image } from '@/components/ui/image';
import BlogCard from '@/components/blog/BlogCard';
import SubscribeForm from '@/components/blog/SubscribeForm';
import { formatDate } from '@/lib/blog';

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(undefined);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    setPost(undefined);
    setRelated([]);
    base44.entities.BlogPost.filter({ slug })
      .then(async (found) => {
        const p = found[0] || null;
        setPost(p);
        if (p?.category) {
          const rel = await base44.entities.BlogPost
            .filter({ category: p.category }, '-published_date', 5)
            .catch(() => []);
          setRelated(rel.filter((r) => r.id !== p.id && r.status === 'published').slice(0, 3));
        }
      })
      .catch(() => setPost(null));
  }, [slug]);

  return (
    <main className="relative min-h-screen bg-black px-5 pb-24 pt-28 text-white md:px-10 md:pb-32 md:pt-36">
      <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#FFD400]/15 blur-[120px]" />

      <div className="relative mx-auto max-w-4xl">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/50 transition hover:text-[#FFD400]"
        >
          <ArrowLeft size={15} /> All posts
        </Link>

        {post === undefined ? (
          <div className="mt-10 animate-pulse space-y-4">
            <div className="h-10 w-3/4 rounded-xl bg-white/[.06]" />
            <div className="h-64 w-full rounded-3xl bg-white/[.06]" />
            <div className="h-4 w-full rounded bg-white/[.06]" />
            <div className="h-4 w-5/6 rounded bg-white/[.06]" />
          </div>
        ) : post === null ? (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/[.03] p-14 text-center">
            <p className="font-heading text-xl uppercase tracking-tight text-white/70">Post not found</p>
            <p className="mt-2 text-sm text-white/40">It may have been moved or unpublished.</p>
          </div>
        ) : (
          <article>
            <header className="mt-8">
              {post.status !== 'published' && (
                <span className="mr-3 rounded-full border border-white/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/60">
                  Draft
                </span>
              )}
              {post.category && (
                <span className="rounded-full border border-[#FFD400]/50 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#FFD400]">
                  {post.category}
                </span>
              )}
              <h1 className="mt-6 text-3xl font-black uppercase leading-[1.02] tracking-[-.04em] md:text-5xl">
                {post.title}
              </h1>
              <p className="mt-5 font-mono text-xs uppercase tracking-[.25em] text-white/40">
                {formatDate(post.published_date || post.created_date)}
              </p>
            </header>

            {post.cover_image_url && (
              <div className="mt-10 overflow-hidden rounded-3xl border border-white/10">
                <Image src={post.cover_image_url} alt={post.title} className="aspect-video w-full" fittingType="fill" />
              </div>
            )}

            {post.excerpt && (
              <p className="mt-10 text-lg font-semibold leading-relaxed text-white/80 md:text-xl">{post.excerpt}</p>
            )}

            <div
              className="blog-body mt-8"
              dangerouslySetInnerHTML={{ __html: post.body || '' }}
            />

            {post.tags?.length > 0 && (
              <div className="mt-12 flex flex-wrap gap-2 border-t border-white/10 pt-8">
                {post.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/15 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-white/50">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </article>
        )}

        {related.length > 0 && (
          <section className="mt-24">
            <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">Keep reading</span>
            <h2 className="mt-4 text-2xl font-black uppercase tracking-tight md:text-3xl">Related posts</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.id} post={p} />
              ))}
            </div>
          </section>
        )}

        <div className="mt-20">
          <SubscribeForm />
        </div>
      </div>
    </main>
  );
}