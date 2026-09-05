import { useEffect, useState } from 'react';
import { Check, Loader2, Pencil, Plus, Trash2, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const DEFAULT_CATEGORIES = ['Guides', 'Royalties', 'Marketing', 'Industry News', 'Artists'];

export default function CategoriesPanel({ onChange }) {
  const [categories, setCategories] = useState(null);
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      let items = await base44.entities.BlogCategory.list('name', 200);
      if (items.length === 0) {
        await base44.entities.BlogCategory.bulkCreate(DEFAULT_CATEGORIES.map((name) => ({ name })));
        items = await base44.entities.BlogCategory.list('name', 200);
      }
      setCategories(items);
    } catch {
      setCategories([]);
    }
    onChange?.();
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (e) => {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    if (categories.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
      setError('That category already exists.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await base44.entities.BlogCategory.create({ name });
      setNewName('');
      load();
    } catch {
      setError('Could not add the category.');
    }
    setBusy(false);
  };

  const saveEdit = async (category) => {
    const name = editName.trim();
    if (!name) return;
    if (categories.some((c) => c.id !== category.id && c.name.toLowerCase() === name.toLowerCase())) {
      setError('That category already exists.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await base44.entities.BlogCategory.update(category.id, { name });
      setEditingId(null);
      load();
    } catch {
      setError('Could not update the category.');
    }
    setBusy(false);
  };

  const remove = async (category) => {
    if (!window.confirm(`Delete "${category.name}"? Existing posts keep this label.`)) return;
    setError('');
    try {
      await base44.entities.BlogCategory.delete(category.id);
      load();
    } catch {
      setError('Could not delete the category.');
    }
  };

  if (!categories) {
    return (
      <div className="mt-20 grid place-items-center">
        <Loader2 className="animate-spin text-[#FFD400]" size={28} />
      </div>
    );
  }

  return (
    <div className="mt-8 max-w-2xl">
      {error && (
        <p className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}

      <div className="rounded-3xl border border-white/10 bg-white/[.03] p-6 md:p-8">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFD400]">Categories</p>
        <p className="mt-2 text-sm text-white/50">
          Manage the category suggestions available when writing posts. Deleting a category never changes existing posts.
        </p>

        <form onSubmit={add} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="New category name"
            className="flex-1 rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#FFD400]/60"
          />
          <button
            type="submit"
            disabled={busy || !newName.trim()}
            className="flex items-center justify-center gap-2 rounded-full bg-[#FFD400] px-6 py-3 text-sm font-bold text-black transition hover:bg-white disabled:opacity-50"
          >
            <Plus size={15} /> Add
          </button>
        </form>

        <div className="mt-8 divide-y divide-white/10">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center justify-between gap-4 py-3.5">
              {editingId === category.id ? (
                <>
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    autoFocus
                    className="flex-1 rounded-xl border border-[#FFD400]/60 bg-white/[.04] px-4 py-2.5 text-sm text-white outline-none"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => saveEdit(category)}
                      disabled={busy}
                      aria-label="Save category"
                      className="grid h-9 w-9 place-items-center rounded-full bg-[#FFD400] text-black disabled:opacity-50"
                    >
                      <Check size={15} />
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      aria-label="Cancel editing"
                      className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white/60 hover:text-white"
                    >
                      <X size={15} />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <span className="truncate text-sm text-white/85">{category.name}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingId(category.id);
                        setEditName(category.name);
                        setError('');
                      }}
                      aria-label="Edit category"
                      className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white/70 transition hover:border-[#FFD400]/60 hover:text-[#FFD400]"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => remove(category)}
                      aria-label="Delete category"
                      className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white/50 transition hover:border-red-500/60 hover:text-red-400"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}