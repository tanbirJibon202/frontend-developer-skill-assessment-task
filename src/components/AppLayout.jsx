import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
const AppLayout = () => {
  return (
    <div className="drawer lg:drawer-open min-h-screen bg-gradient-to-br from-[#020618] via-[#162456] to-[#0F172B]">
      <input id="sidebar-drawer" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col h-screen overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 custom-scrollbar">
          <Outlet />
        </main>
      </div>
      <div className="drawer-side z-40">
        <label htmlFor="sidebar-drawer" className="drawer-overlay"></label>
        <div className="w-72 min-h-full bg-[#0a0f1f] border-r border-white/5">
          <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default AppLayout;
