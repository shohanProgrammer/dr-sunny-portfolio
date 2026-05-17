"use client";

import { useState, useEffect, useCallback } from "react";
import { useToast } from "@/components/admin/Toast";
import { Plus, Trash2, Edit2, Star } from "lucide-react";

interface Testimonial {
  id?: string;
  name: string;
  content: string;
  rating: number;
}

const empty: Testimonial = { name: "", content: "", rating: 5 };

export default function TestimonialsPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState<Testimonial[]>([]);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    fetch("/api/testimonials").then((r) => r.json()).then((d) => { setItems(d); setLoading(false); });
  }, []);
  useEffect(() => { load(); }, [load]);

  const handleSave = async () => {
    if (!editing) return;
    const method = editing.id ? "PUT" : "POST";
    const url = editing.id ? `/api/testimonials/${editing.id}` : "/api/testimonials";
    try {
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
      if (res.ok) { showToast(editing.id ? "Updated!" : "Added!"); setEditing(null); load(); }
      else showToast("Failed to save", "error");
    } catch { showToast("Error", "error"); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this testimonial?")) return;
    try {
      const res = await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
      if (res.ok) { showToast("Deleted!"); load(); }
    } catch { showToast("Failed to delete", "error"); }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-accent/30 border-t-accent rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary">Testimonials</h1>
          <p className="text-text-secondary text-sm mt-1">Manage patient reviews</p>
        </div>
        <button onClick={() => setEditing({ ...empty })} className="btn-primary !text-sm"><Plus className="w-4 h-4 mr-2" />Add Review</button>
      </div>

      {editing && (
        <div className="admin-card mb-6">
          <h2 className="text-lg font-semibold text-primary mb-4">{editing.id ? "Edit" : "New"} Testimonial</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Patient Name</label>
              <input className="input-field" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Review</label>
              <textarea rows={4} className="input-field resize-none" value={editing.content} onChange={(e) => setEditing({ ...editing, content: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((r) => (
                  <button key={r} type="button" onClick={() => setEditing({ ...editing, rating: r })}>
                    <Star className={`w-6 h-6 ${r <= editing.rating ? "text-amber-400 fill-amber-400" : "text-gray-300"}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-5">
            <button onClick={handleSave} className="btn-primary !text-sm">Save</button>
            <button onClick={() => setEditing(null)} className="btn-ghost !text-sm">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {items.map((t) => (
          <div key={t.id} className="admin-card flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-semibold text-primary">{t.name}</p>
                <div className="flex gap-0.5">{Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />)}</div>
              </div>
              <p className="text-sm text-text-muted line-clamp-2">{t.content}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => setEditing(t)} className="btn-ghost !text-sm !py-1.5"><Edit2 className="w-3.5 h-3.5" /></button>
              <button onClick={() => handleDelete(t.id!)} className="btn-danger !text-sm !py-1.5"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-center text-text-muted py-12">No testimonials yet.</p>}
      </div>
    </div>
  );
}
