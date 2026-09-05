import { useEffect, useState } from 'react';
import { BarChart3, BellRing, FileText, Loader2, Lock, Pencil, Plus, Settings, Trash2, UserPlus, Users } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import BlogEditor from '@/components/blog/BlogEditor';
import SubscribersPanel from '@/components/blog/SubscribersPanel';
import AnalyticsPanel from '@/components/blog/AnalyticsPanel';
import CategoriesPanel from '@/components/blog/CategoriesPanel';
import AdminsPanel from '@/components/blog/AdminsPanel';
import { formatDate } from '@/lib/blog';

export default function BlogAdmin() {
  const [user, setUser] = useState(undefined); // undefined = checking, null = not logged in
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null = list, 'new' = create, post = edit
  const [note, setNote] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [tab, setTab] = useState('posts');
  const [managedCategories, setManagedCategories] = useState([]);

  const loadCategories = () => {
    base44.entities.BlogCategory.list('name', 200)
      .then(setManagedCategories)
      .catch(() => setManagedCategories([]));
  };

  useEffect(() => {
    if (user?.role === 'admin') loadCategories();
  }, [user]);

  const categories = Array.from(
    new Set([
      ...managedCategories.map((c) => c.name),
      ...posts.map((p) => p.category).filter(Boolean),
    ])
  ).sort();

  useEffect(() => {
    base44.auth
      .me()
      .then((u) => setUser(u))
      .catch(() => {
        setUser(null);
        base44.auth.redirectToLogin('/blog-admin');
      });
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

  const notifySubscribers = async (post) => {
    setBusyId(post.id);
    setNote('');
    try {
      const res = await base44.functions.invoke('notifyBlogSubscribers', { post_id: post.id });
      const result = res?.data ?? {};
      if (result.error) {
        setNote(`Emails failed: ${result.error}`);
      } else {
        setNote(
          `Emails sent to ${result.sent ?? 0} subscriber(s)` +
            (result.failed ? `, ${result.failed} failed.` : '.')
        );
      }
    } catch {
      setNote('Notifications failed. Please try again.');
    }
    setBusyId(null);
  };

  const togglePublish = async (post) => {
    setBusyId(post.id);
    setNote('');
    try {
      const data = { status: post.status === 'published' ? 'draft' : 'published' };
      if (data.status === 'published' && !post.published_date) {
        data.published_date = new Date().toISOString();
      }
      await base44.entities.BlogPost.update(post.id, data);
      load();
    } catch {
      setNote('Could not update the post.');
    }
    setBusyId(null);
  };

  const remove = async (post) => {
    if (!window.confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    setBusyId(post.id);
    setNote('');
    try {
      await base44.entities.BlogPost.delete(post.id);
      load();
    } catch {
      setNote('Could not delete the post.');
    }
    setBusyId(null);
  };

  // Auth check in progress
  if (user === undefined) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#0A0A0A]">
        <Loader2 className="animate-spin text-[#FFD400]" size={32} />
      </div>
    );
  }

  // Not an admin
  if (!user || user.role !== 'admin') {
    return (
      <section className="grid min-h-screen place-items-center bg-[#0A0A0A] px-5">
        <div className="max-w-md text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-[#FFD400]/40 bg-[#FFD400]/10">
            <Lock className="text-[#FFD400]" size={26} />
          </div>
          <h1 className="mt-6 text-2xl font-black uppercase tracking-[-.05em]">Admins only</h1>
          <p className="mt-3 text-white/60">
            Sign in with an admin account to manage blog posts.
          </p>
          <button
            onClick={() => base44.auth.redirectToLogin('/blog-admin')}
            className="mt-8 rounded-full bg-[#FFD400] px-7 py-3 text-sm font-bold text-black transition hover:bg-white"
          >
            Sign in
          </button>
        </div>
      </section>
    );
  }

  // Editor view
  if (editing) {
    const editingPost = editing === 'new' ? null : editing;
    const slugs = posts
      .filter((p) => !editingPost || p.id !== editingPost.id)
      .map((p) => p.slug);
    return (
      <BlogEditor
        post={editingPost}
        categories={categories}
        existingSlugs={slugs}
        onCancel={() => setEditing(null)}
        onSaved={() => {
          setEditing(null);
          setNote('Post saved.');
          load();
          loadCategories();
        }}
      />
    );
  }

  // List view
  return (
    <section className="min-h-screen bg-[#0A0A0A] px-5 pb-20 pt-28 md:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-[.3em] text-[#FFD400]">Blog admin</span>
            <h1 className="mt-4 text-3xl font-black uppercase leading-none tracking-[-.05em] md:text-4xl">
              Manage posts
            </h1>
          </div>
          <button
            onClick={() => setEditing('new')}
            className="flex w-fit items-center gap-2 rounded-full bg-[#FFD400] px-6 py-3 text-sm font-bold text-black transition hover:bg-white"
          >
            <Plus size={16} /> New post
          </button>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {[
            { id: 'posts', label: 'Posts', icon: FileText },
            { id: 'subscribers', label: 'Subscribers', icon: Users },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 },
            { id: 'admins', label: 'Admins', icon: UserPlus },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition ${
                tab === id
                  ? 'bg-[#FFD400] text-black'
                  : 'border border-white/15 text-white/60 hover:border-[#FFD400]/50 hover:text-white'
              }`}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        {note && tab === 'posts' && (
          <p className="mt-6 rounded-xl border border-[#FFD400]/40 bg-[#FFD400]/10 px-4 py-3 text-sm text-[#FFD400]">
            {note}
          </p>
        )}

        {tab === 'subscribers' && <SubscribersPanel />}
        {tab === 'analytics' && <AnalyticsPanel />}
        {tab === 'admins' && <AdminsPanel />}
        {tab === 'settings' && <CategoriesPanel onChange={loadCategories} />}

        {tab === 'posts' && (loading ? (
          <div className="mt-20 grid place-items-center">
            <Loader2 className="animate-spin text-[#FFD400]" size={28} />
          </div>
        ) : posts.length === 0 ? (
          <div className="mt-20 rounded-3xl border border-white/10 bg-white/[.03] p-14 text-center">
            <p className="text-white/50">No posts yet. Create your first one.</p>
          </div>
        ) : (
          <div className="mt-10 space-y-4">
            {posts.map((post) => (
              <div
                key={post.id}
                className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[.03] p-5 sm:flex-row sm:items-center"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${
                        post.status === 'published'
                          ? 'bg-[#FFD400] text-black'
                          : 'border border-white/20 text-white/60'
                      }`}
                    >
                      {post.status}
                    </span>
                    {post.category && (
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#FFD400]">
                        {post.category}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 text-lg font-bold leading-snug text-white">{post.title}</h2>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-white/40">
                    /blog/{post.slug}
                    {post.published_date ? ` · ${formatDate(post.published_date)}` : ''}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {post.status === 'published' && (
                    <button
                      onClick={() => notifySubscribers(post)}
                      disabled={busyId === post.id}
                      className="flex items-center gap-1.5 rounded-full border border-[#FFD400]/50 px-4 py-2 text-xs font-bold text-[#FFD400] transition hover:bg-[#FFD400]/10 disabled:opacity-50"
                    >
                      {busyId === post.id ? (
                        <Loader2 size={13} className="animate-spin" />
                      ) : (
                        <BellRing size={13} />
                      )}
                      Notify
                    </button>
                  )}
                  <button
                    onClick={() => togglePublish(post)}
                    disabled={busyId === post.id}
                    className="rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-white/70 transition hover:text-white disabled:opacity-50"
                  >
                    {post.status === 'published' ? 'Unpublish' : 'Publish'}
                  </button>
                  <button
                    onClick={() => setEditing(post)}
                    disabled={busyId === post.id}
                    aria-label="Edit post"
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white/70 transition hover:border-[#FFD400]/60 hover:text-[#FFD400] disabled:opacity-50"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => remove(post)}
                    disabled={busyId === post.id}
                    aria-label="Delete post"
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white/50 transition hover:border-red-500/60 hover:text-red-400 disabled:opacity-50"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}