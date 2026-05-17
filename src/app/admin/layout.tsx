import AdminSidebar from "@/components/admin/Sidebar";
import { ToastProvider } from "@/components/admin/Toast";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <div className="flex min-h-screen bg-surface">
        <AdminSidebar />
        <main className="flex-1 lg:ml-0 min-h-screen">
          <div className="p-6 lg:p-8 pt-16 lg:pt-8 max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </ToastProvider>
  );
}
