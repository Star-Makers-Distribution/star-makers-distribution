import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, Lock } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import BlogEditor from '@/components/blog/BlogEditor';
import { formatDate } from '@/lib/blog';

export default function BlogAdmin() {
  const [user, setUser] = useState(undefined);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null = list, {} = new, post = edit
  const [note, setNote] = useState('');

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => setUser(null));
  }, []);

  const load = async () => {
    setLoading(true);
    try {
      const all = await base44.entities.BlogPost.list('-created_date', 100);
      setPosts(all);
    } catch {
      setPosts([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (user?.role === 'admin') load();
  }, [user]);

  if (user === undefined) {
    return (
      <main className="grid min-h-screen place-items-center bg-black text-white">
        <Loader2 size={28} className="animate-spin text-[#FFD400]" />
      </main>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <main className="grid min-h-screen place-items-center bg-black px-5 text-white">
        <div className="max-w-md rounded-3xl border border-[#FFD400]/40 bg-white/[.04] p-10 text-center backdrop-blur-xl">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#FFD400]">
            <Lock size={24} className="text-black" />
          </div>
          <h1 className="mt-6 font-heading text-2xl uppercase tracking-tight">Admins only</h1>
          <p className="mt-3 text-sm leading-relaxed text-white/60">
            You need to be logged in with an admin account to manage blog posts.
          </p>
          <button
            onClick={() => base44.auth.redirectToLogin('/blog-admin')}
            className="mt-8 rounded-full bg-[#FFD400] px-8 py-3.5 font-bold text-black transition hover:bg-white"
          >
            Log in
          </button>
        </div>
      </main>
    );
  }

  const togglePublish = async (post) => {
    setNote('');
    try {
      if (post.status === 'published') {
        await base44.entities.BlogPost.update(post.id, { status: 'draft' });
        setNote(`"${post.title}" unpublished.`);
      } else {
        await base44.entities.BlogPost.update(post.id, {
          status: 'published',
          published_date: post.published_date || new Date().toISOString(),
        });
        let extra = '';
        try {
          const res = await base44.functions.invoke('notifyBlogSubscribers', { post_id: post.id });
          extra = ` · Email sent to ${(res.data || {}).sent ?? 0} subscribers`;
        } catch {
          extra = ' · Email notification failed';
        }
        setNote(`"${post.title}" published${extra}`);
      }
      await load();
    } catch (e) {
      setNote(e.message || 'Something went wrong.');
    }
  };

  const remove = async (post) => {
    if (!window.confirm(`Delete "${post.title}" permanently?`)) return;
    await base44.entities.BlogPost.delete(post.id).catch(() => {});
    setNote(`"${post.title}" deleted.`);
    await load();
  };

  const handleSaved = (saved, publish, extraNote) => {
    setEditing(null);
    setNote(publish ? `"${saved.title}" published${extraNote}` : `"${saved.title}" saved as draft.`);
    load();
  };

  const drafts = posts.filter((p) => p.status === 'draft').length;

  return (
    <main className="relative min-h-screen bg-black px-5 pb-24 pt-28 text-white md:px-10 md:pt-36">
      <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#FFD400]/15 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        {editing !== null ? (
          <>
            <button
              onClick={() => setEditing(null)}
              className="mb-8 font-mono text-xs uppercase tracking-widest text-white/50 transition hover:text-[#FFD400]"
            >
              ← Back to posts
            </button>
            <h1 className="mb-8 text-3xl font-black uppercase tracking-tight md:text-4xl">
              {editing.id ? 'Edit post' : 'New post'}
            </h1>
            <BlogEditor
              post={editing.id ? editing : null}
              existingSlugs={posts.map((p) => p.slug)}
              onCancel={() => setEditing(null)}
              onSaved={handleSaved}
            />
          </>
        ) : (
          <>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">Blog admin</span>
                <h1 className="mt-4 text-4xl font-black uppercase leading-[.9] tracking-[-.05em] md:text-5xl">
                  Manage <span className="text-[#FFD400]">posts</span>
                </h1>
                <p className="mt-4 font-mono text-xs uppercase tracking-widest text-white/40">
                  {posts.length} total · {drafts} draft{drafts === 1 ? '' : 's'}
                </p>
              </div>
              <button
                onClick={() => { setEditing({}); setNote(''); }}
                className="pulse-button inline-flex items-center gap-3 rounded-full bg-[#FFD400] px-7 py-4 font-bold text-black transition hover:bg-white"
              >
                <Plus size={18} /> New post
              </button>
            </div>

            {note && (
              <p className="mt-6 rounded-2xl border border-[#FFD400]/40 bg-[#FFD400]/10 px-6 py-4 text-sm font-semibold text-[#FFD400]">
                {note}
              </p>
            )}

            <div className="mt-10 space-y-4">
              {loading ? (
                <div className="flex justify-center py-16">
                  <Loader2 size={28} className="animate-spin text-[#FFD400]" />
                </div>
              ) : posts.length === 0 ? (
                <div className="rounded-3xl border border-white/10 bg-white/[.03] p-14 text-center">
                  <p className="font-heading text-xl uppercase tracking-tight text-white/70">No posts yet</p>
                  <p className="mt-2 text-sm text-white/40">Create your first blog post to get started.</p>
                </div>
              ) : (
                posts.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[.03] p-6 backdrop-blur-md transition hover:border-[#FFD400]/40 md:flex-row md:items-center md:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest ${
                            p.status === 'published' ? 'bg-[#FFD400] text-black' : 'border border-white/25 text-white/60'
                          }`}
                        >
                          {p.status}
                        </span>
                        {p.category && (
                          <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">{p.category}</span>
                        )}
                      </div>
                      <h2 className="mt-2 truncate text-lg font-bold text-white">{p.title}</h2>
                      <p className="mt-1 font-mono text-xs text-white/35">
                        /blog/{p.slug} · {formatDate(p.published_date || p.created_date)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        onClick={() => togglePublish(p)}
                        className={`rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-widest transition ${
                          p.status === 'published'
                            ? 'border border-white/25 text-white/70 hover:border-white/60 hover:text-white'
                            : 'bg-[#FFD400] text-black hover:bg-white'
                        }`}
                      >
                        {p.status === 'published' ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        onClick={() => { setEditing(p); setNote(''); }}
                        aria-label="Edit"
                        className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/70 transition hover:border-[#FFD400] hover:text-[#FFD400]"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => remove(p)}
                        aria-label="Delete"
                        className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/70 transition hover:border-red-400 hover:text-red-400"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );
}