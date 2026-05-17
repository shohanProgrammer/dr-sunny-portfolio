"use client";

import { useState, useEffect } from "react";
import { useToast } from "@/components/admin/Toast";
import { Plus, Save, Trash2, MapPin } from "lucide-react";

interface Chamber {
  id?: string;
  name: string; address: string; days: string; hours: string; phone: string; mapEmbed: string; order: number;
}

const empty: Chamber = { name: "", address: "", days: "", hours: "", phone: "", mapEmbed: "", order: 0 };

export default function ChambersPage() {
  const { showToast } = useToast();
  const [chambers, setChambers] = useState<Chamber[]>([]);
  const [editing, setEditing] = useState<Chamber | null>(null);
  const [loading, setLoading] = useState(true);

  const load = () => fetch("/api/chambers").then((r) => r.json()).then((d) => { setChambers(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    if (!editing) return;
    const method = editing.id ? "PUT" : "POST";
    const url = editing.id ? `/api/chambers/${editing.id}` : "/api/chambers";
    try {
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
      if (res.ok) { showToast(editing.id ? "Chamber updated!" : "Chamber added!"); setEditing(null); load(); }
      else showToast("Failed to save", "error");
    } catch { showToast("Failed to save", "error"); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this chamber?")) return;
    try {
      const res = await fetch(`/api/chambers/${id}`, { method: "DELETE" });
      if (res.ok) { showToast("Chamber deleted!"); load(); }
    } catch { showToast("Failed to delete", "error"); }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-accent/30 border-t-accent rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary">Chambers Manager</h1>
          <p className="text-text-secondary text-sm mt-1">Manage clinic locations</p>
        </div>
        <button onClick={() => setEditing({ ...empty, order: chambers.length + 1 })} className="btn-primary !text-sm">
          <Plus className="w-4 h-4 mr-2" />Add Chamber
        </button>
      </div>

      {editing && (
        <div className="admin-card mb-6">
          <h2 className="text-lg font-semibold text-primary mb-4">{editing.id ? "Edit" : "New"} Chamber</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-text-secondary mb-1">Name</label><input className="input-field" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></div>
            <div><label className="block text-sm font-medium text-text-secondary mb-1">Phone</label><input className="input-field" value={editing.phone} onChange={(e) => setEditing({ ...editing, phone: e.target.value })} /></div>
            <div className="md:col-span-2"><label className="block text-sm font-medium text-text-secondary mb-1">Address</label><input className="input-field" value={editing.address} onChange={(e) => setEditing({ ...editing, address: e.target.value })} /></div>
            <div><label className="block text-sm font-medium text-text-secondary mb-1">Visiting Days</label><input className="input-field" value={editing.days} onChange={(e) => setEditing({ ...editing, days: e.target.value })} /></div>
            <div><label className="block text-sm font-medium text-text-secondary mb-1">Hours</label><input className="input-field" value={editing.hours} onChange={(e) => setEditing({ ...editing, hours: e.target.value })} /></div>
            <div className="md:col-span-2"><label className="block text-sm font-medium text-text-secondary mb-1">Google Map Embed URL</label><input className="input-field" value={editing.mapEmbed} onChange={(e) => setEditing({ ...editing, mapEmbed: e.target.value })} /></div>
            <div><label className="block text-sm font-medium text-text-secondary mb-1">Order</label><input type="number" className="input-field" value={editing.order} onChange={(e) => setEditing({ ...editing, order: parseInt(e.target.value) || 0 })} /></div>
          </div>
          <div className="flex gap-3 mt-5">
            <button onClick={handleSave} className="btn-primary !text-sm"><Save className="w-4 h-4 mr-2" />Save</button>
            <button onClick={() => setEditing(null)} className="btn-ghost !text-sm">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {chambers.map((c) => (
          <div key={c.id} className="admin-card flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center"><MapPin className="w-5 h-5 text-teal-600" /></div>
              <div>
                <p className="font-semibold text-primary">{c.name}</p>
                <p className="text-sm text-text-muted">{c.days} • {c.hours}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setEditing(c)} className="btn-ghost !text-sm !py-1.5">Edit</button>
              <button onClick={() => handleDelete(c.id!)} className="btn-danger !text-sm !py-1.5"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          </div>
        ))}
        {chambers.length === 0 && <p className="text-center text-text-muted py-12">No chambers yet. Add your first chamber.</p>}
      </div>
    </div>
  );
}
