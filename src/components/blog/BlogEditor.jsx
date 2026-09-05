import { useMemo, useRef, useState } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { ArrowLeft, ImagePlus, Loader2, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { slugify, plainExcerpt } from '@/lib/blog';

export default function BlogEditor({ post, categories = [], existingSlugs, onCancel, onSaved }) {
  const [title, setTitle] = useState(post?.title || '');
  const [slug, setSlug] = useState(post?.slug || '');
  const [slugEdited, setSlugEdited] = useState(!!post?.slug);
  const [category, setCategory] = useState(post?.category || 'Guides');
  const [categoryModeNew, setCategoryModeNew] = useState(
    !!post?.category && !categories.includes(post.category)
  );
  const [tags, setTags] = useState((post?.tags || []).join(', '));
  const [excerpt, setExcerpt] = useState(post?.excerpt || '');
  const [cover, setCover] = useState(post?.cover_image_url || '');
  const [body, setBody] = useState(post?.body || '');
  const [notify, setNotify] = useState(false);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef(null);
  const quillRef = useRef(null);
  const imageFileRef = useRef(null);
  const docFileRef = useRef(null);

  const insertImageFile = async (file) => {
    setError('');
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      const editor = quillRef.current?.getEditor();
      const range = editor.getSelection(true);
      editor.insertEmbed(range.index, 'image', file_url);
      editor.setSelection(range.index + 1);
    } catch {
      setError('Image upload failed. Please try again.');
    }
  };

  const insertDocumentFile = async (file) => {
    setError('');
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      const editor = quillRef.current?.getEditor();
      const range = editor.getSelection(true);
      editor.insertText(range.index, file.name, 'link', file_url);
      editor.setSelection(range.index + file.name.length);
    } catch {
      setError('File upload failed. Please try again.');
    }
  };

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [2, 3, false] }],
          ['bold', 'italic', 'underline'],
          [{ list: 'ordered' }, { list: 'bullet' }],
          ['link', 'image', 'video', 'blockquote'],
          ['document', 'clean'],
        ],
        handlers: {
          image: () => imageFileRef.current?.click(),
          document: () => docFileRef.current?.click(),
        },
      },
    }),
    []
  );

  const handleTitle = (value) => {
    setTitle(value);
    if (!slugEdited) setSlug(slugify(value));
  };

  const uploadCover = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      setCover(file_url);
    } catch {
      setError('Image upload failed. Please try again.');
    }
    setUploading(false);
  };

  const save = async (publishNow) => {
    const cleanSlug = slugify(slug || title);
    if (!title.trim()) {
      setError('Add a title first.');
      return;
    }
    if (!cleanSlug) {
      setError('Add a URL slug first.');
      return;
    }
    if (existingSlugs.includes(cleanSlug)) {
      setError(`The slug "${cleanSlug}" is already used by another post.`);
      return;
    }
    setBusy(true);
    setError('');
    if (category && !categories.includes(category)) {
      base44.entities.BlogCategory.create({ name: category }).catch(() => {});
    }
    try {
      const data = {
        title: title.trim(),
        slug: cleanSlug,
        category,
        tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
        excerpt: (excerpt || plainExcerpt(body)).trim(),
        cover_image_url: cover,
        body,
        status: publishNow ? 'published' : 'draft',
      };
      if (publishNow && !post?.published_date) {
        data.published_date = new Date().toISOString();
      }
      let saved;
      if (post) {
        saved = await base44.entities.BlogPost.update(post.id, data);
      } else {
        saved = await base44.entities.BlogPost.create(data);
      }
      const savedPost = saved?.data ?? saved;
      if (publishNow && notify) {
        const res = await base44.functions.invoke('notifyBlogSubscribers', { post_id: savedPost.id });
        const result = res?.data ?? {};
        if (result.error) {
          setError(`Post saved, but subscriber emails failed: ${result.error}`);
          setBusy(false);
          return;
        }
      }
      onSaved(savedPost);
    } catch (err) {
      setError(err?.message || 'Could not save the post.');
    }
    setBusy(false);
  };

  return (
    <section className="min-h-screen bg-[#0A0A0A] px-5 pb-20 pt-28 md:px-10">
      <div className="mx-auto max-w-4xl">
        <button
          onClick={onCancel}
          className="mb-8 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/50 transition hover:text-[#FFD400]"
        >
          <ArrowLeft size={14} /> Back to posts
        </button>
        <h1 className="text-2xl font-black uppercase tracking-[-.05em] md:text-3xl">
          {post ? 'Edit post' : 'New post'}
        </h1>

        <div className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">Title</label>
            <input
              value={title}
              onChange={(e) => handleTitle(e.target.value)}
              placeholder="Post title"
              className="w-full rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-lg text-white outline-none placeholder:text-white/30 focus:border-[#FFD400]/60"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">URL slug</label>
              <div className="flex items-center rounded-xl border border-white/10 bg-white/[.04] focus-within:border-[#FFD400]/60">
                <span className="pl-4 font-mono text-xs text-white/30">/blog/</span>
                <input
                  value={slug}
                  onChange={(e) => {
                    setSlug(e.target.value);
                    setSlugEdited(true);
                  }}
                  placeholder="post-url"
                  className="w-full bg-transparent px-2 py-3 text-sm text-white outline-none placeholder:text-white/30"
                />
              </div>
            </div>
            <div>
              <label className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">Category</label>
              {categoryModeNew ? (
                <div className="flex gap-2">
                  <input
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    autoFocus
                    placeholder="New category name"
                    className="w-full rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#FFD400]/60"
                  />
                  <button
                    type="button"
                    onClick={() => setCategoryModeNew(false)}
                    className="whitespace-nowrap rounded-xl border border-white/20 px-4 text-xs font-bold text-white/60 transition hover:text-white"
                  >
                    Choose existing
                  </button>
                </div>
              ) : (
                <select
                  value={categories.includes(category) ? category : ''}
                  onChange={(e) => {
                    if (e.target.value === '__new__') {
                      setCategoryModeNew(true);
                      setCategory('');
                    } else {
                      setCategory(e.target.value);
                    }
                  }}
                  className="w-full appearance-none rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm text-white outline-none focus:border-[#FFD400]/60"
                >
                  <option value="" disabled>Choose a category</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                  <option value="__new__">+ Add new category…</option>
                </select>
              )}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">Tags (comma separated)</label>
              <input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="distribution, royalties"
                className="w-full rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#FFD400]/60"
              />
            </div>
            <div>
              <label className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">Excerpt (auto if empty)</label>
              <input
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Short summary shown on cards"
                className="w-full rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#FFD400]/60"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">Cover image</label>
            {cover ? (
              <div className="relative w-fit">
                <img src={cover} alt="Cover preview" className="h-40 w-auto rounded-xl border border-white/10 object-cover" />
                <button
                  onClick={() => setCover('')}
                  className="absolute -right-3 -top-3 grid h-7 w-7 place-items-center rounded-full bg-red-500 text-white transition hover:bg-red-400"
                  aria-label="Remove cover"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="flex items-center gap-2 rounded-xl border border-dashed border-white/20 bg-white/[.02] px-5 py-4 text-sm text-white/60 transition hover:border-[#FFD400]/60 hover:text-[#FFD400] disabled:opacity-50"
              >
                {uploading ? <Loader2 size={16} className="animate-spin" /> : <ImagePlus size={16} />}
                {uploading ? 'Uploading…' : 'Upload cover image'}
              </button>
            )}
            <input ref={fileRef} type="file" accept="image/*" onChange={uploadCover} className="hidden" />
            <input
              ref={imageFileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) insertImageFile(file);
                e.target.value = '';
              }}
            />
            <input
              ref={docFileRef}
              type="file"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) insertDocumentFile(file);
                e.target.value = '';
              }}
            />
          </div>

          <div>
            <label className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">Content</label>
            <ReactQuill ref={quillRef} theme="snow" value={body} onChange={setBody} modules={modules} />
          </div>

          {error && (
            <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>
          )}

          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-white/70">
              <input
                type="checkbox"
                checked={notify}
                onChange={(e) => setNotify(e.target.checked)}
                className="h-4 w-4 accent-[#FFD400]"
              />
              Email subscribers when publishing
            </label>
            <div className="flex gap-3">
              <button
                onClick={onCancel}
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white/70 transition hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={() => save(false)}
                disabled={busy}
                className="rounded-full border border-[#FFD400]/60 px-6 py-3 text-sm font-bold text-[#FFD400] transition hover:bg-[#FFD400]/10 disabled:opacity-50"
              >
                Save draft
              </button>
              <button
                onClick={() => save(true)}
                disabled={busy}
                className="flex items-center gap-2 rounded-full bg-[#FFD400] px-6 py-3 text-sm font-bold text-black transition hover:bg-white disabled:opacity-50"
              >
                {busy && <Loader2 size={16} className="animate-spin" />}
                {post?.status === 'published' ? 'Update & publish' : 'Publish'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}