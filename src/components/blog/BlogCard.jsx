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
          <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#FFD400]/15 to-transparent">
            <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">Star Makers</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-[#FFD400]">
          {post.category && <span>{post.category}</span>}
          {post.published_date && <span className="text-white/40">{formatDate(post.published_date)}</span>}
        </div>
        <h3 className={`mt-3 font-black uppercase leading-tight tracking-tight text-white transition group-hover:text-[#FFD400] ${featured ? 'text-xl md:text-3xl' : 'text-lg'}`}>
          {post.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60 md:text-base">
          {post.excerpt || plainExcerpt(post.body)}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest text-[#FFD400]">
          Read <ArrowUpRight size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}