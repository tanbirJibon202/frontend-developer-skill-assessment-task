import {
  HiOutlineDocumentDuplicate,
  HiOutlineCalendar,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiChevronLeft,
  HiChevronRight,
} from "react-icons/hi2";
const Appointments = () => {
  const appointments = Array(8).fill({
    name: "Jane.D",
    phone: "01960685765",
    mail: "admin@gmail.com",
    device: "Apple/Iphone 13pro",
    repair: "Screen",
    date: "02/06/2026",
    slot: "1",
    time: "09:00",
  });
  return (
    <div className="min-h-screen flex flex-col space-y-6 md:space-y-8 text-white pb-6 md:pb-10">
      <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
        <StatusCard
          title="Total Booked"
          value="34"
          trend="+8 this week"
          icon={<HiOutlineCalendar />}
          color="blue"
        />
        <StatusCard
          title="AI Booked"
          value="28"
          trend="82% of total"
          icon={<HiOutlineCheckCircle />}
          color="emerald"
        />
        <StatusCard
          title="Pending"
          value="3"
          trend="Awaiting confirmation"
          icon={<HiOutlineClock />}
          color="orange"
        />
      </div>
      <div className="bg-[#0F172B]/40 border border-white/5 p-5 sm:p-6 rounded-2xl">
        <p className="text-sm font-semibold text-slate-300 mb-3">
          Booking Link
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            readOnly
            value="https://techstore.com/book?id=store123"
            className="
              flex-1 bg-[#020817]/60 border border-white/10 rounded-xl
              px-4 py-3 text-sm text-slate-300 outline-none
            "
          />
          <button
            className="
            flex items-center justify-center gap-2
            bg-[#0F172B] border border-white/20 px-5 sm:px-6 py-3
            rounded-xl hover:bg-white/5 transition-all text-sm font-medium
            shadow-[0_0_15px_rgba(255,255,255,0.02)]
          "
          >
            <HiOutlineDocumentDuplicate className="text-slate-400 text-lg" />
            Copy Link
          </button>
        </div>
      </div>
      <div className="flex-1 bg-[#0F172B]/40 border border-white/5 rounded-2xl flex flex-col overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-white/5 text-base font-semibold text-slate-200">
          Appointments
        </div>
        <div className="hidden lg:block flex-1 overflow-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-[#0F172B] border-b border-white/5 text-xs uppercase tracking-wider text-slate-400 font-bold">
              <tr>
                <th className="px-6 py-4">Client Name</th>
                <th className="px-6 py-4">Client Phone</th>
                <th className="px-6 py-4">Client Email</th>
                <th className="px-6 py-4">Device</th>
                <th className="px-6 py-4">Repair Type</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-center">Slot</th>
                <th className="px-6 py-4">Start Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {appointments.map((item, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-blue-400 underline decoration-blue-400/30 cursor-pointer">
                    {item.name}
                  </td>
                  <td className="px-6 py-4 text-slate-300">{item.phone}</td>
                  <td className="px-6 py-4 text-slate-400 italic">
                    {item.mail}
                  </td>
                  <td className="px-6 py-4 text-slate-300">{item.device}</td>
                  <td className="px-6 py-4 text-slate-300">{item.repair}</td>
                  <td className="px-6 py-4 text-slate-300">{item.date}</td>
                  <td className="px-6 py-4 text-slate-300 text-center">
                    {item.slot}
                  </td>
                  <td className="px-6 py-4 text-slate-300">{item.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="lg:hidden flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
          {appointments.map((item, idx) => (
            <div
              key={idx}
              className="
                bg-white/5 border border-white/10 rounded-xl p-4
                hover:bg-white/10 transition-colors
              "
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="text-base font-semibold text-blue-400">
                    {item.name}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {item.device} • {item.repair}
                  </p>
                </div>
                <span className="text-xs bg-blue-500/20 text-blue-300 px-2.5 py-1 rounded-full">
                  Slot {item.slot}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-slate-500">Phone</p>
                  <p className="font-medium">{item.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Email</p>
                  <p className="font-medium text-slate-300">{item.mail}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Date</p>
                  <p className="font-medium">{item.date}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Time</p>
                  <p className="font-medium">{item.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 sm:p-6 border-t border-white/5 flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-sm font-medium shrink-0 bg-[#0F172B]/30">
          <button className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors">
            <HiChevronLeft className="text-lg" /> Prev
          </button>
          <div className="flex gap-1.5 sm:gap-2 items-center">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                className={`
                  w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg text-sm
                  ${
                    num === 2
                      ? "bg-blue-600/30 text-blue-400 border border-blue-500/40 shadow-sm"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }
                `}
              >
                {num}
              </button>
            ))}
            <span className="px-2 text-slate-600">...</span>
            <button className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-slate-400 hover:text-white">
              11
            </button>
          </div>
          <button className="flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors">
            Next <HiChevronRight className="text-lg" />
          </button>
        </div>
      </div>
    </div>
  );
};
const StatusCard = ({ title, value, trend, icon, color }) => {
  const colors = {
    blue: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    orange: "text-orange-400 bg-orange-500/10 border-orange-500/20",
  };
  return (
    <div
      className={`p-5 sm:p-6 rounded-2xl border ${colors[color]} space-y-3 md:space-y-4`}
    >
      <div className="flex items-center gap-3">
        <div className={`p-3 rounded-xl ${colors[color].split(" ")[1]}`}>
          {icon}
        </div>
        <p className="text-xs uppercase font-bold text-slate-500 tracking-wider">
          {title}
        </p>
      </div>
      <div>
        <h2 className="text-3xl md:text-4xl font-bold">{value}</h2>
        <p className="text-xs md:text-sm font-medium mt-1.5 text-slate-300">
          {trend}
        </p>
      </div>
    </div>
  );
};
export default Appointments;
