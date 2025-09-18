// RootLayout.tsx
import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Header from "@/component/Header";

export default function RootLayout() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <Suspense fallback={<div className="p-4 text-sm">Loading…</div>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
