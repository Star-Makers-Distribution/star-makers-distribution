import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { formatDate, plainExcerpt } from '@/lib/blog';

export default function BlogCard({ post, featured = false }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[.03] backdrop-blur-md transition hover:border-[#FFD400]/60 hover:bg-white/[.05] ${
        featured ? 'md:grid md:grid-cols-2 md:items-center' : ''
      }`}
    >
      <div className={`relative overflow-hidden ${featured ? 'aspect-[16/10] md:aspect-auto md:h-full md:min-h-[320px]' : 'aspect-video'}`}>
        {post.cover_image_url ? (
          <Image
            src={post.cover_image_url}
            alt={post.title}
            className="h-full w-full transition duration-500 group-hover:scale-[1.04]"
            fittingType="fill"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#FFD400]/20 to-black font-heading text-4xl text-white/20">
            SM
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>
      <div className={`flex flex-1 flex-col p-6 ${featured ? 'md:p-10' : ''}`}>
        <div className="flex items-center gap-3">
          {post.category && (
            <span className="rounded-full border border-[#FFD400]/50 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#FFD400]">
              {post.category}
            </span>
          )}
          {featured && <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">Featured</span>}
        </div>
        <h3 className={`mt-4 font-heading uppercase leading-[1.05] tracking-tight text-white transition group-hover:text-[#FFD400] ${featured ? 'text-2xl md:text-3xl' : 'text-lg'}`}>
          {post.title}
        </h3>
        <p className={`mt-3 flex-1 leading-relaxed text-white/60 ${featured ? 'text-base md:text-lg' : 'text-sm'}`}>
          {post.excerpt || plainExcerpt(post.body, featured ? 200 : 120)}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="font-mono text-xs uppercase tracking-widest text-white/40">{formatDate(post.published_date || post.created_date)}</span>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#FFD400] text-black transition group-hover:rotate-45">
            <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </Link>
  );
}