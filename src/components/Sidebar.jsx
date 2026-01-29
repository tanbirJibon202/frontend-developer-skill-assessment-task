import { NavLink } from "react-router-dom";
import {
  HiOutlineViewGrid,
  HiOutlinePhone,
  HiOutlineCalendar,
  HiOutlineCog,
  HiLogout,
} from "react-icons/hi";
const Sidebar = () => {
  const menuItems = [
    { name: "Dashboard Overview", path: "/", icon: <HiOutlineViewGrid /> },
    { name: "Call Logs", path: "/call-logs", icon: <HiOutlinePhone /> },
    {
      name: "Appointments",
      path: "/appointments",
      icon: <HiOutlineCalendar />,
    },
    { name: "Settings", path: "/settings", icon: <HiOutlineCog /> },
  ];
  return (
    <aside className="w-72 h-screen sticky top-0 bg-[#111B3C] border-r border-white/10 flex flex-col p-4 md:p-6 overflow-y-auto">
      <div className="flex justify-center mb-10 md:mb-12">
        <div className="bg-[#00FFA3] p-3 rounded-xl shadow-[0_0_20px_rgba(0,255,163,0.5)]">
          <svg
            className="w-10 h-10 text-black"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
      </div>

      <nav className="flex-1 space-y-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300
              ${isActive ? "bg-blue-500/10 border border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.15)] text-white font-bold" : "text-slate-400 hover:text-white hover:bg-white/5"}
            `}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="text-sm">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-2 border-t border-white/10">
        <div className="flex items-center gap-4 px-4 py-2 text-red-500 cursor-pointer hover:bg-red-500/5 rounded-xl transition-all">
          <HiLogout className="text-2xl" />
          <span className="font-bold text-sm">Log Out</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
