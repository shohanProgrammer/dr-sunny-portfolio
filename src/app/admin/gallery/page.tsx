"use client";

import { useState, useEffect, useCallback } from "react";
import { useToast } from "@/components/admin/Toast";
import { Upload, Trash2, Image as ImageIcon } from "lucide-react";

interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  order: number;
}

export default function GalleryPage() {
  const { showToast } = useToast();
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const load = useCallback(() => {
    fetch("/api/gallery").then((r) => r.json()).then((d) => { setImages(d); setLoading(false); });
  }, []);
  useEffect(() => { load(); }, [load]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);
      try {
        const uploadRes = await fetch("/api/upload", { method: "POST", body: formData });
        const { url } = await uploadRes.json();
        if (url) {
          await fetch("/api/gallery", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url, caption: file.name, order: 0 }) });
        }
      } catch { showToast("Upload failed for " + file.name, "error"); }
    }
    showToast("Images uploaded!");
    setUploading(false);
    load();
    e.target.value = "";
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this image?")) return;
    try {
      const res = await fetch(`/api/gallery/${id}`, { method: "DELETE" });
      if (res.ok) { showToast("Deleted!"); load(); }
    } catch { showToast("Failed to delete", "error"); }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-accent/30 border-t-accent rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary">Gallery</h1>
          <p className="text-text-secondary text-sm mt-1">Upload and manage doctor photos</p>
        </div>
        <label className={`btn-primary !text-sm cursor-pointer ${uploading ? "opacity-60 pointer-events-none" : ""}`}>
          <Upload className="w-4 h-4 mr-2" />{uploading ? "Uploading..." : "Upload Photos"}
          <input type="file" accept="image/*" multiple onChange={handleUpload} className="hidden" />
        </label>
      </div>

      {images.length === 0 ? (
        <div className="admin-card text-center py-16">
          <ImageIcon className="w-12 h-12 text-text-muted mx-auto mb-3" />
          <p className="text-text-muted">No images yet. Upload your first photo.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img) => (
            <div key={img.id} className="group relative aspect-square rounded-xl overflow-hidden bg-surface border border-border">
              <img src={img.url} alt={img.caption} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button onClick={() => handleDelete(img.id)} className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              {img.caption && <p className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs px-2 py-1 truncate">{img.caption}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
