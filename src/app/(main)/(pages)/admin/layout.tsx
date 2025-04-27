import { Toaster } from "@/components/ui/sonner";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="admin-container">
      <main>
        {children}
        <Toaster richColors expand={false} position="bottom-right" />
      </main>
    </div>
  );
}
