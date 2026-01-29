import { FaBars, FaBell } from "react-icons/fa";
import { useLocation } from "react-router-dom";
const Topbar = () => {
  const location = useLocation();
  const notificationCount = 6;
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === "/" || path === "/dashboard") {
      return "Dashboard Overview";
    }
    if (path === "/call-logs") {
      return "Call Logs & History";
    }
    if (path === "/appointments") {
      return "Appointments";
    }
    if (path === "/settings") {
      return "Settings";
    }
    return "Dashboard Overview";
  };
  const pageTitle = getPageTitle();
  return (
    <header
      className="
        sticky top-0 z-30 w-full bg-[#111B3C] backdrop-blur-md border-b border-white/10 shadow-xl shadow-black/40"
    >
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5 md:py-4">
        <div className="flex items-center gap-4 lg:gap-6">
          <label
            htmlFor="sidebar-drawer"
            className="lg:hidden btn btn-ghost btn-square text-slate-300 hover:bg-white/5"
          >
            <FaBars className="text-xl" />
          </label>
          <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-white tracking-tight">
            {pageTitle}
          </h1>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <button
            className="
              relative btn btn-ghost btn-circle text-slate-300
              hover:text-white hover:bg-white/5 transition-all
            "
          >
            <FaBell size={19} />
            {notificationCount > 0 && (
              <span
                className="
                  absolute -top-1 -right-1 flex items-center justify-center
                  min-w-[18px] h-[18px] bg-red-600 text-white
                  text-[10px] font-bold rounded-full px-1.5
                  border-2 border-[#0a0f1f]
                  shadow-[0_0_10px_rgba(220,38,38,0.6)]
                "
              >
                {notificationCount}
              </span>
            )}
          </button>
          <div className=" rounded-full">
            <img
              className="w-12 rounded-full"
              alt="Tailwind CSS Navbar component"
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
export default Topbar;
