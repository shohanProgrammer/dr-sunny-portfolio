"use client";

import { useState, useEffect } from "react";
import { useToast } from "@/components/admin/Toast";
import { Save, Upload } from "lucide-react";

export default function BioManagerPage() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [bio, setBio] = useState({
    name: "", qualifications: "", specialty: "", tagline: "", biography: "",
    photoUrl: "", experience: "", patients: "", awards: "", ctaLink: "",
  });

  useEffect(() => {
    fetch("/api/bio").then((r) => r.json()).then((data) => {
      if (data && !data.error) setBio(data);
      setLoading(false);
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/bio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bio),
      });
      if (res.ok) showToast("Bio updated successfully!");
      else showToast("Failed to update", "error");
    } catch { showToast("Failed to update", "error"); }
    setSaving(false);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.url) {
        setBio({ ...bio, photoUrl: data.url });
        showToast("Photo uploaded!");
      }
    } catch { showToast("Upload failed", "error"); }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-accent/30 border-t-accent rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary">Bio Manager</h1>
          <p className="text-text-secondary text-sm mt-1">Edit doctor profile information</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-primary !text-sm disabled:opacity-60">
          <Save className="w-4 h-4 mr-2" />{saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div className="space-y-6">
        <div className="admin-card">
          <h2 className="text-lg font-semibold text-primary mb-4">Photo</h2>
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-2xl bg-surface border border-border overflow-hidden flex items-center justify-center">
              {bio.photoUrl ? <img src={bio.photoUrl} alt="Doctor" className="w-full h-full object-cover" /> : <span className="text-text-muted text-xs">No photo</span>}
            </div>
            <label className="btn-secondary !text-sm cursor-pointer">
              <Upload className="w-4 h-4 mr-2" />Upload Photo
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
            </label>
          </div>
        </div>

        <div className="admin-card grid md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Full Name</label>
            <input className="input-field" value={bio.name} onChange={(e) => setBio({ ...bio, name: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Specialty</label>
            <input className="input-field" value={bio.specialty} onChange={(e) => setBio({ ...bio, specialty: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-text-secondary mb-2">Qualifications</label>
            <input className="input-field" value={bio.qualifications} onChange={(e) => setBio({ ...bio, qualifications: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-text-secondary mb-2">Tagline</label>
            <input className="input-field" value={bio.tagline} onChange={(e) => setBio({ ...bio, tagline: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-text-secondary mb-2">Biography</label>
            <textarea rows={6} className="input-field resize-none" value={bio.biography} onChange={(e) => setBio({ ...bio, biography: e.target.value })} />
          </div>
        </div>

        <div className="admin-card grid md:grid-cols-3 gap-5">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Years of Experience</label>
            <input className="input-field" value={bio.experience} onChange={(e) => setBio({ ...bio, experience: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Patients Treated</label>
            <input className="input-field" value={bio.patients} onChange={(e) => setBio({ ...bio, patients: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Awards</label>
            <input className="input-field" value={bio.awards} onChange={(e) => setBio({ ...bio, awards: e.target.value })} />
          </div>
          <div className="md:col-span-3">
            <label className="block text-sm font-medium text-text-secondary mb-2">CTA Link (WhatsApp/Booking URL)</label>
            <input className="input-field" value={bio.ctaLink} onChange={(e) => setBio({ ...bio, ctaLink: e.target.value })} />
          </div>
        </div>
      </div>
    </div>
  );
}
