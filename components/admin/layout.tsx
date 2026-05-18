import Sidebar from "@/components/admin/Sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#f7f7f7]">
      <Sidebar />                    {/* ← Now works perfectly */}

      <main className="flex-1 px-10 py-12">
        {children}
      </main>
    </div>
  );
}