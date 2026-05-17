"use client";

import { useState, useEffect } from "react";
import { useToast } from "@/components/admin/Toast";
import { Save, Phone, Mail, Facebook, Youtube, MessageCircle, Instagram } from "lucide-react";

interface ContactInfo {
  phone: string; email: string; facebook: string; youtube: string; whatsapp: string; instagram: string;
}

export default function ContactInfoPage() {
  const { showToast } = useToast();
  const [info, setInfo] = useState<ContactInfo>({ phone: "", email: "", facebook: "", youtube: "", whatsapp: "", instagram: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/contact").then((r) => r.json()).then((d) => { if (d && !d.error) setInfo(d); setLoading(false); });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/contact", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(info) });
      if (res.ok) showToast("Contact info updated!");
      else showToast("Failed to save", "error");
    } catch { showToast("Error saving", "error"); }
    setSaving(false);
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-accent/30 border-t-accent rounded-full animate-spin" /></div>;

  const fields = [
    { key: "phone" as const, label: "Phone Number", icon: Phone, placeholder: "+880 1700-000000", type: "tel" },
    { key: "email" as const, label: "Email Address", icon: Mail, placeholder: "doctor@email.com", type: "email" },
    { key: "facebook" as const, label: "Facebook URL", icon: Facebook, placeholder: "https://facebook.com/...", type: "url" },
    { key: "youtube" as const, label: "YouTube URL", icon: Youtube, placeholder: "https://youtube.com/...", type: "url" },
    { key: "whatsapp" as const, label: "WhatsApp URL", icon: MessageCircle, placeholder: "https://wa.me/...", type: "url" },
    { key: "instagram" as const, label: "Instagram URL", icon: Instagram, placeholder: "https://instagram.com/...", type: "url" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary">Contact Info</h1>
          <p className="text-text-secondary text-sm mt-1">Update contact details and social media links</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-primary !text-sm disabled:opacity-60">
          <Save className="w-4 h-4 mr-2" />{saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div className="admin-card grid md:grid-cols-2 gap-5">
        {fields.map(({ key, label, icon: Icon, placeholder, type }) => (
          <div key={key}>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              <span className="flex items-center gap-2"><Icon className="w-4 h-4" />{label}</span>
            </label>
            <input type={type} className="input-field" value={info[key]} onChange={(e) => setInfo({ ...info, [key]: e.target.value })} placeholder={placeholder} />
          </div>
        ))}
      </div>
    </div>
  );
}
