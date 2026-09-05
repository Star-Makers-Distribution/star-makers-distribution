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
    <section className="relative min-h-screen bg-black px-5 pb-24 pt-32 md:px-10">
      <div className="absolute inset-0 chart-grid opacity-25" />
      <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#FFD400]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-3xl">
        <a href="#top" aria-label="Star Makers home" className="mx-auto mb-8 block w-fit">
          <Image
            src="https://media.base44.com/images/public/user_6a8b788e6597efd0af2291b7/cc353b339_a51f10eb8__.PNG"
            alt="Star Makers Distribution"
            className="h-14 w-28 object-contain"
            fittingType="fit"
          />
        </a>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-white/50 transition hover:text-[#FFD400]"
        >
          <ArrowLeft size={14} /> Back to blog
        </Link>

        {post === undefined ? (
          <div className="flex justify-center py-24">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-[#FFD400]" />
          </div>
        ) : post === null ? (
          <div className="py-24 text-center">
            <h1 className="text-2xl font-black uppercase tracking-tight text-white md:text-3xl">
              Post not found
            </h1>
            <p className="mt-4 text-white/55">This story may have been moved or unpublished.</p>
            <Link
              to="/blog"
              className="mt-8 inline-block rounded-full bg-[#FFD400] px-7 py-3 font-bold uppercase tracking-widest text-black transition hover:bg-white"
            >
              Browse the blog
            </Link>
          </div>
        ) : (
          <article>
            <header className="mt-8">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-widest">
                {post.category && (
                  <span className="rounded-full border border-[#FFD400]/50 px-3 py-1 text-[#FFD400]">
                    {post.category}
                  </span>
                )}
                {post.published_date && (
                  <span className="text-white/40">{formatDate(post.published_date)}</span>
                )}
              </div>
              <h1 className="mt-5 text-3xl font-black uppercase leading-[1.05] tracking-[-.04em] text-white md:text-4xl">
                {(() => {
                  const words = (post.title || '').split(' ');
                  const last = words.pop();
                  return (
                    <>
                      {words.join(' ')}{' '}
                      <span className="text-[#FFD400]">{last}</span>
                    </>
                  );
                })()}
              </h1>
              {post.excerpt && (
                <p className="mt-5 text-lg leading-relaxed text-white/60">{post.excerpt}</p>
              )}
            </header>

            {post.cover_image_url && (
              <div className="mt-8 overflow-hidden rounded-3xl border border-white/10">
                <Image
                  src={post.cover_image_url}
                  alt={post.title}
                  className="aspect-[16/9] w-full"
                  fittingType="fill"
                />
              </div>
            )}

            <div
              className="blog-body mt-10"
              dangerouslySetInnerHTML={{ __html: post.body || '' }}
            />

            {post.tags?.length > 0 && (
              <div className="mt-10 flex flex-wrap gap-2 border-t border-white/10 pt-6">
                {post.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}

            {related.length > 0 && (
              <div className="mt-16">
                <h2 className="text-xl font-black uppercase tracking-tight text-white">
                  Keep <span className="text-[#FFD400]">reading</span>
                </h2>
                <div className="mt-6 grid gap-6 md:grid-cols-3">
                  {related.map((r) => (
                    <BlogCard key={r.id} post={r} />
                  ))}
                </div>
              </div>
            )}

            <div className="mt-16">
              <SubscribeForm />
            </div>
          </article>
        )}
      </div>
    </section>
  );
}