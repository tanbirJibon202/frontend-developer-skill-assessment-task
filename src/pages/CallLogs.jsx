import { HiOutlineSearch, HiOutlinePlay } from "react-icons/hi";
import { IoCallOutline } from "react-icons/io5";
import { MdOutlineWatchLater } from "react-icons/md";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { FiFileText } from "react-icons/fi";
const CallLogs = () => {
  const calls = [
    {
      id: 1,
      phone: "+1 (555) 345-6789",
      time: "09:42 AM",
      duration: "5:23",
      status: "AI Resolved",
      type: "Quote Provided",
      tag: "Screen",
      active: true,
    },
    {
      id: 2,
      phone: "+1 (555) 345-6789",
      time: "09:42 AM",
      duration: "5:23",
      status: "Warm Transfer",
      type: "Escalated to technician",
      tag: "Software",
    },
    {
      id: 3,
      phone: "+1 (555) 345-6789",
      time: "09:42 AM",
      duration: "5:23",
      status: "Appointment",
      type: "Appointment Booked",
      tag: "Battery",
    },
    {
      id: 4,
      phone: "+1 (555) 345-6789",
      time: "09:42 AM",
      duration: "0:20",
      status: "Dropped",
      type: "Call Dropped",
      tag: "Unknown",
    },
    {
      id: 5,
      phone: "+1 (555) 345-6789",
      time: "09:42 AM",
      duration: "5:23",
      status: "AI Resolved",
      type: "Quote Provided",
      tag: "Screen",
    },
  ];
  return (
    <div className="min-h-screen flex flex-col space-y-4 md:space-y-6 text-white pb-6 md:pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shrink-0">
        <div className="flex-1 relative min-w-0">
          <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by phone number, issue type..."
            className="
              w-full bg-[#0F172B]/60 border border-white/5 rounded-xl
              py-3 pl-12 pr-4 text-sm
              focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20
              transition-all
            "
          />
        </div>
        <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-hide">
          <select className="bg-[#0F172B] border border-white/10 rounded-lg px-4 py-2.5 text-sm outline-none min-w-[120px]">
            <option>All Type</option>
          </select>
          <select className="bg-[#0F172B] border border-white/10 rounded-lg px-4 py-2.5 text-sm outline-none min-w-[120px]">
            <option>All Issues</option>
          </select>
          <select className="bg-[#0F172B] border border-white/10 rounded-lg px-4 py-2.5 text-sm outline-none min-w-[120px]">
            <option>Today</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-6 flex-1 min-h-0">
        <div className="lg:w-2/5 bg-[#0F172B]/40 border border-white/5 rounded-2xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-white/5 text-base font-semibold text-slate-200">
            Call List
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-3 sm:p-4 space-y-3">
            {calls.map((call) => (
              <div
                key={call.id}
                className={`
                  p-4 rounded-xl border transition-all cursor-pointer
                  ${
                    call.active
                      ? "bg-blue-600/10 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                      : "bg-white/5 border-white/5 hover:bg-white/10"
                  }
                `}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#2B7FFF] rounded-xl flex items-center justify-center">
                      <IoCallOutline className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold">
                        {call.phone}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        2025-12-16 • {call.time}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`
                      text-xs px-2.5 py-1 rounded-full font-medium uppercase shrink-0
                      ${
                        call.status === "AI Resolved"
                          ? "bg-emerald-500/20 text-emerald-400"
                          : call.status === "Dropped"
                            ? "bg-red-500/20 text-red-400"
                            : "bg-orange-500/20 text-orange-400"
                      }
                    `}
                  >
                    {call.status}
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 text-xs text-slate-400 mt-2">
                  <span className="flex items-center gap-1">
                    <MdOutlineWatchLater /> {call.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <IoMdCheckmarkCircleOutline />
                    {call.type}
                  </span>
                  <span className="bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                    {call.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 bg-[#0F172B]/40 border border-white/5 rounded-2xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-white/5 text-base font-semibold text-slate-200">
            Call Details
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-5 sm:p-6 lg:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <DetailItem label="Phone Number" value="+1 (555) 123-4567" />
              <DetailItem label="Duration" value="4:32" />
              <DetailItem label="Date & Time" value="2025-12-16 10:45 AM" />
              <DetailItem label="Issue Type" value="Screen" />

              <DetailItem
                className="rounded-full"
                label="Call Type"
                value="AI Resolved"
              />

              <DetailItem label="Outcome" value="Quote provided" />
            </div>
            <button
              className="
              w-full bg-purple-900/30 border border-purple-500/30 text-purple-300
              py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-medium
              hover:bg-purple-900/50 transition-all shadow-lg
            "
            >
              <HiOutlinePlay className="w-5 h-5" /> Play Audio Recording
            </button>
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <FiFileText /> Conversation Transcript
              </h3>
              <div className="bg-[#020817]/50 border border-white/5 rounded-xl p-5 space-y-5 text-sm leading-relaxed">
                <TranscriptRow
                  role="AI Assistant"
                  color="text-emerald-400"
                  text="Thank you for calling UBreakiFix! How can I help you today?"
                />
                <TranscriptRow
                  role="Customer"
                  color="text-blue-400"
                  text="Hi, my iPhone 13 screen is cracked. How much would it cost to repair?"
                />
                <TranscriptRow
                  role="AI Assistant"
                  color="text-emerald-400"
                  text="I can help you with that! For an iPhone 13 screen repair, our price is $199. This includes parts, labor, and comes with a 90-day warranty. Would you like to book an appointment?"
                />
                <TranscriptRow
                  role="Customer"
                  color="text-blue-400"
                  text="Yes, please! When are you available?"
                />
                <TranscriptRow
                  role="AI Assistant"
                  color="text-emerald-400"
                  text="Great! I have availability today at 2:00 PM or tomorrow at 10:00 AM. Which works better for you?"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
const DetailItem = ({ label, value }) => (
  <div className="space-y-1">
    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">
      {label}
    </p>
    <p className="text-sm font-medium text-slate-200">{value}</p>
  </div>
);
const TranscriptRow = ({ role, color, text }) => (
  <div className="space-y-1">
    <p className={`${color} text-xs font-bold uppercase tracking-wide`}>
      {role}:
    </p>
    <p className="text-slate-300 leading-relaxed">{text}</p>
  </div>
);
export default CallLogs;
