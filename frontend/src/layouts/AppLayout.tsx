import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex">
        <aside className="sticky top-0 h-screen">
          <Sidebar />
        </aside>

        <main className="flex-1 p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
