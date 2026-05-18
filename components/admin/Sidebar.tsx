// components/admin/Sidebar.tsx
import { ReactNode } from 'react';

interface Props {
  children?: ReactNode;     // ← Made optional with ?
}

export default function Sidebar({ children }: Props) {
  return (
    <aside className="w-64 bg-white border-r border-zinc-200 min-h-screen p-6 flex-shrink-0">
      {/* ==================== YOUR SIDEBAR CONTENT ==================== */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-800">Admin</h1>
        {/* Add logo or title here */}
      </div>

      <nav className="space-y-1">
        {/* Your navigation links go here */}
      </nav>

      {/* Render children if any are passed */}
      {children}
    </aside>
  );
}