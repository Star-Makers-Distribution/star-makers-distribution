import { useState } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { Image as ImageIcon, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Image } from '@/components/ui/image';
import { slugify, plainExcerpt } from '@/lib/blog';

const toolbar = [
  [{ header: [2, 3, false] }],
  ['bold', 'italic', 'underline'],
  [{ list: 'ordered' }, { list: 'bullet' }],
  ['link', 'blockquote'],
  ['clean'],
];

const CATEGORIES = ['Guides', 'Royalties', 'Marketing', 'Industry News', 'Artists'];

export default function BlogEditor({ post, existingSlugs, onCancel, onSaved }) {
  const [title, setTitle] = useState(post?.title || '');
  const [slug, setSlug] = useState(post?.slug || '');
  const [slugEdited, setSlugEdited] = useState(!!post?.slug);
  const [category, setCategory] = useState(post?.category || 'Guides');
  const [tags, setTags] = useState((post?.tags || []).join(', '));
  const [excerpt, setExcerpt] = useState(post?.excerpt || '');
  const [body, setBody] = useState(post?.body || '');
  const [cover, setCover] = useState(post?.cover_image_url || '');
  const [uploading, setUploading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const uploadCover = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const res = await base44.integrations.Core.UploadFile({ file });
      setCover(res.file_url);
    } catch {
      setError('Cover image upload failed. Please try again.');
    }
    setUploading(false);
  };

  const save = async (publish) => {
    if (!title.trim() || !body.trim()) {
      setError('Title and body are required.');
      return;
    }
    setBusy(true);
    setError('');
    let finalSlug = slugify(slugEdited ? slug : title);
    if (!finalSlug) {
      setError('Please provide a valid URL slug.');
      setBusy(false);
      return;
    }
    if (existingSlugs.includes(finalSlug) && finalSlug !== post?.slug) {
      finalSlug = `${finalSlug}-${Date.now().toString().slice(-4)}`;
    }
    const record = {
      title: title.trim(),
      slug: finalSlug,
      category: category || 'Guides',
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      excerpt: excerpt.trim() || plainExcerpt(body),
      body,
      cover_image_url: cover,
      status: publish ? 'published' : 'draft',
      published_date: publish ? post?.published_date || new Date().toISOString() : post?.published_date || '',
    };
    try {
      const saved = post?.id
        ? await base44.entities.BlogPost.update(post.id, record)
        : await base44.entities.BlogPost.create(record);
      let note = '';
      if (publish) {
        try {
          const res = await base44.functions.invoke('notifyBlogSubscribers', { post_id: saved.id });
          note = ` · Email sent to ${(res.data || {}).sent ?? 0} subscribers`;
        } catch {
          note = ' · Email notification failed';
        }
      }
      onSaved(saved, publish, note);
    } catch (e) {
      setError(e.message || 'Could not save the post.');
    }
    setBusy(false);
  };

  return (
    <div className="relative rounded-3xl border border-white/10 bg-white/[.03] p-6 backdrop-blur-xl md:p-8">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="md:col-span-2 block">
          <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-[#FFD400]">Title</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title"
            className="w-full rounded-2xl border border-white/15 bg-black/50 px-5 py-3.5 text-lg font-bold text-white placeholder:text-white/35 focus:border-[#FFD400] focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-[#FFD400]">URL slug</span>
          <div className="flex items-center rounded-2xl border border-white/15 bg-black/50 px-4 focus-within:border-[#FFD400]">
            <span className="shrink-0 font-mono text-sm text-white/40">/blog/</span>
            <input
              value={slugEdited ? slug : slugify(title)}
              onChange={(e) => { setSlug(e.target.value); setSlugEdited(true); }}
              placeholder="post-url"
              className="w-full bg-transparent px-1 py-3.5 font-mono text-sm text-white placeholder:text-white/35 focus:outline-none"
            />
          </div>
        </label>
        <label className="block">
          <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-[#FFD400]">Category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-2xl border border-white/15 bg-black/50 px-5 py-3.5 text-white focus:border-[#FFD400] focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="bg-black">{c}</option>
            ))}
          </select>
        </label>
        <label className="md:col-span-2 block">
          <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-[#FFD400]">Tags (comma separated)</span>
          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="playlists, pitching, spotify"
            className="w-full rounded-2xl border border-white/15 bg-black/50 px-5 py-3.5 text-white placeholder:text-white/35 focus:border-[#FFD400] focus:outline-none"
          />
        </label>
        <label className="md:col-span-2 block">
          <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-[#FFD400]">Excerpt (optional — auto-generated if empty)</span>
          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            rows={2}
            placeholder="Short summary shown on cards and in emails"
            className="w-full rounded-2xl border border-white/15 bg-black/50 px-5 py-3.5 text-white placeholder:text-white/35 focus:border-[#FFD400] focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-6">
        <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-[#FFD400]">Cover image</span>
        {cover ? (
          <div className="relative w-full overflow-hidden rounded-2xl border border-white/15 md:max-w-md">
            <Image src={cover} alt="Cover preview" className="aspect-video w-full" fittingType="fill" />
            <button
              onClick={() => setCover('')}
              className="absolute right-3 top-3 rounded-full bg-black/70 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-white hover:bg-[#FFD400] hover:text-black"
            >
              Remove
            </button>
          </div>
        ) : (
          <label className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-white/20 px-6 py-8 text-sm font-semibold text-white/50 transition hover:border-[#FFD400] hover:text-[#FFD400] md:max-w-md">
            {uploading ? <Loader2 size={18} className="animate-spin" /> : <ImageIcon size={18} />}
            {uploading ? 'Uploading…' : 'Click to upload a cover image'}
            <input type="file" accept="image/*" onChange={uploadCover} className="hidden" />
          </label>
        )}
      </div>

      <div className="mt-6">
        <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-[#FFD400]">Body</span>
        <ReactQuill value={body} onChange={setBody} modules={{ toolbar }} theme="snow" placeholder="Write the post…" />
      </div>

      {error && <p className="mt-4 font-semibold text-red-400">{error}</p>}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          onClick={onCancel}
          disabled={busy}
          className="rounded-full border border-white/25 px-7 py-3.5 font-bold text-white/70 transition hover:border-white/60 hover:text-white"
        >
          Cancel
        </button>
        <button
          onClick={() => save(false)}
          disabled={busy}
          className="rounded-full border-2 border-[#FFD400] px-7 py-3.5 font-bold text-[#FFD400] transition hover:bg-[#FFD400]/10"
        >
          Save draft
        </button>
        <button
          onClick={() => save(true)}
          disabled={busy}
          className="rounded-full bg-[#FFD400] px-7 py-3.5 font-bold text-black transition hover:bg-white"
        >
          {busy ? 'Publishing…' : 'Publish & notify subscribers'}
        </button>
      </div>
    </div>
  );
}