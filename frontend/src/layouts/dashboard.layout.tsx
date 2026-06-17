import { Outlet } from "react-router-dom";

import { Sidebar } from "../components/sidebar";

import { Navbar } from "../components/navbar";

export function DashboardLayout() {
  return (
    <div className="h-screen flex bg-[#0f0f0f] text-white">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
