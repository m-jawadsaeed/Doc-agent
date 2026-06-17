import { Outlet } from "react-router-dom";

import { Sidebar } from "../components/sidebar";
import { Navbar } from "../components/navbar";

export function DashboardLayout() {
  return (
    <div className="min-h-screen flex">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="p-6 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
