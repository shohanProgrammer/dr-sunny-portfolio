"use client";

import { useState, useEffect, useCallback } from "react";
import { useToast } from "@/components/admin/Toast";
import { Trash2, Mail, CheckCircle, Circle } from "lucide-react";

interface Message {
  id: string;
  name: string;
  phone: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export default function MessagesPage() {
  const { showToast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Message | null>(null);

  const load = useCallback(() => {
    fetch("/api/messages").then((r) => r.json()).then((d) => { setMessages(d); setLoading(false); });
  }, []);
  useEffect(() => { load(); }, [load]);

  const markRead = async (id: string) => {
    await fetch(`/api/messages/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ read: true }) });
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this message?")) return;
    try {
      const res = await fetch(`/api/messages/${id}`, { method: "DELETE" });
      if (res.ok) { showToast("Message deleted!"); setSelected(null); load(); }
    } catch { showToast("Failed to delete", "error"); }
  };

  const unread = messages.filter((m) => !m.read).length;

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-accent/30 border-t-accent rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary">Messages Inbox</h1>
          <p className="text-text-secondary text-sm mt-1">{unread} unread {unread === 1 ? "message" : "messages"}</p>
        </div>
      </div>

      {selected ? (
        <div className="admin-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-primary">Message from {selected.name}</h2>
            <button onClick={() => setSelected(null)} className="btn-ghost !text-sm">← Back</button>
          </div>
          <div className="space-y-3 mb-6 text-sm text-text-secondary">
            <p><span className="font-medium text-primary">Name:</span> {selected.name}</p>
            <p><span className="font-medium text-primary">Phone:</span> <a href={`tel:${selected.phone}`} className="text-accent">{selected.phone}</a></p>
            <p><span className="font-medium text-primary">Date:</span> {new Date(selected.createdAt).toLocaleString()}</p>
          </div>
          <div className="p-4 bg-surface rounded-xl text-text-secondary leading-relaxed">{selected.message}</div>
          <div className="flex gap-3 mt-5">
            {!selected.read && <button onClick={() => { markRead(selected.id); setSelected({ ...selected, read: true }); }} className="btn-primary !text-sm"><CheckCircle className="w-4 h-4 mr-2" />Mark as Read</button>}
            <button onClick={() => handleDelete(selected.id)} className="btn-danger !text-sm"><Trash2 className="w-4 h-4 mr-2" />Delete</button>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          {messages.map((m) => (
            <div key={m.id} onClick={() => { setSelected(m); if (!m.read) markRead(m.id); }}
              className={`admin-card cursor-pointer hover:shadow-md transition-all flex items-center justify-between gap-4 ${!m.read ? "border-l-4 border-l-accent" : ""}`}>
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${!m.read ? "bg-accent" : "bg-transparent"}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={`font-medium truncate ${!m.read ? "text-primary" : "text-text-secondary"}`}>{m.name}</p>
                    <span className="text-xs text-text-muted flex-shrink-0">{m.phone}</span>
                  </div>
                  <p className="text-sm text-text-muted truncate">{m.message}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-xs text-text-muted">{new Date(m.createdAt).toLocaleDateString()}</span>
                <button onClick={(e) => { e.stopPropagation(); handleDelete(m.id); }} className="p-1.5 text-text-muted hover:text-red-500 transition-colors rounded">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          {messages.length === 0 && (
            <div className="admin-card text-center py-16">
              <Mail className="w-12 h-12 text-text-muted mx-auto mb-3" />
              <p className="text-text-muted">No messages yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
