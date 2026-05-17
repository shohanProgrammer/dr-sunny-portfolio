"use client";

import { useState, useEffect, useCallback } from "react";
import { useToast } from "@/components/admin/Toast";
import { Plus, Trash2, Edit2, FileText, Eye, EyeOff } from "lucide-react";
import dynamic from "next/dynamic";

const TipTapEditor = dynamic(() => import("@/components/admin/TipTapEditor"), { ssr: false });

interface Advice {
  id?: string;
  title: string;
  excerpt: string;
  body: string;
  coverImage: string;
  published: boolean;
}

const empty: Advice = { title: "", excerpt: "", body: "", coverImage: "", published: true };

export default function AdvicesPage() {
  const { showToast } = useToast();
  const [advices, setAdvices] = useState<Advice[]>([]);
  const [editing, setEditing] = useState<Advice | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    fetch("/api/advices").then((r) => r.json()).then((d) => { setAdvices(d); setLoading(false); });
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleSave = async () => {
    if (!editing) return;
    const method = editing.id ? "PUT" : "POST";
    const url = editing.id ? `/api/advices/${editing.id}` : "/api/advices";
    try {
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
      if (res.ok) { showToast(editing.id ? "Advice updated!" : "Advice created!"); setEditing(null); load(); }
      else showToast("Failed to save", "error");
    } catch { showToast("Error saving", "error"); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this advice?")) return;
    try {
      const res = await fetch(`/api/advices/${id}`, { method: "DELETE" });
      if (res.ok) { showToast("Advice deleted!"); load(); }
    } catch { showToast("Failed to delete", "error"); }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.url) { setEditing({ ...editing, coverImage: data.url }); showToast("Image uploaded!"); }
    } catch { showToast("Upload failed", "error"); }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-accent/30 border-t-accent rounded-full animate-spin" /></div>;

  if (editing) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-primary">{editing.id ? "Edit" : "New"} Advice</h1>
          <button onClick={() => setEditing(null)} className="btn-ghost !text-sm">← Back</button>
        </div>
        <div className="space-y-5">
          <div className="admin-card">
            <div className="grid md:grid-cols-2 gap-5 mb-5">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-text-secondary mb-2">Title</label>
                <input className="input-field" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-text-secondary mb-2">Excerpt</label>
                <textarea rows={2} className="input-field resize-none" value={editing.excerpt} onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Cover Image</label>
                <div className="flex gap-3 items-center">
                  {editing.coverImage && <img src={editing.coverImage} alt="" className="w-16 h-16 object-cover rounded-lg" />}
                  <label className="btn-secondary !text-sm cursor-pointer">Upload<input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" /></label>
                </div>
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-3 cursor-pointer">
                  <div onClick={() => setEditing({ ...editing, published: !editing.published })} className={`relative w-11 h-6 rounded-full transition-colors ${editing.published ? "bg-accent" : "bg-gray-200"}`}>
                    <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${editing.published ? "translate-x-5" : ""}`} />
                  </div>
                  <span className="text-sm font-medium text-text-secondary">{editing.published ? "Published" : "Draft"}</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Body Content</label>
              <TipTapEditor content={editing.body} onChange={(html) => setEditing({ ...editing, body: html })} />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={handleSave} className="btn-primary !text-sm">Save Advice</button>
            <button onClick={() => setEditing(null)} className="btn-ghost !text-sm">Cancel</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary">Health Advices</h1>
          <p className="text-text-secondary text-sm mt-1">Manage blog posts and health tips</p>
        </div>
        <button onClick={() => setEditing({ ...empty })} className="btn-primary !text-sm"><Plus className="w-4 h-4 mr-2" />New Advice</button>
      </div>

      <div className="space-y-3">
        {advices.map((a) => (
          <div key={a.id} className="admin-card flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center"><FileText className="w-5 h-5 text-blue-600" /></div>
              <div>
                <p className="font-semibold text-primary line-clamp-1">{a.title}</p>
                <p className="text-sm text-text-muted line-clamp-1">{a.excerpt}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${a.published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>{a.published ? "Published" : "Draft"}</span>
              <button onClick={() => setEditing(a)} className="btn-ghost !text-sm !py-1.5"><Edit2 className="w-3.5 h-3.5" /></button>
              <button onClick={() => handleDelete(a.id!)} className="btn-danger !text-sm !py-1.5"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          </div>
        ))}
        {advices.length === 0 && <p className="text-center text-text-muted py-12">No advices yet. Create your first health article.</p>}
      </div>
    </div>
  );
}
