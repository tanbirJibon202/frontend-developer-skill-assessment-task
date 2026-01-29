import {
  HiOutlinePhone,
  HiOutlineChip,
  HiOutlineSwitchHorizontal,
  HiOutlineCalendar,
  HiOutlineClock,
  HiOutlineXCircle,
} from "react-icons/hi";
import StatCard from "../components/StatCard";
import CallTrendsChart from "../components/CallTrendsChart";

const ActivityItem = ({ dot, text, time }) => (
  <div className="flex gap-3 sm:gap-4 items-center bg-white/5 p-4 rounded-xl border border-white/5 transition-all hover:bg-white/10 overflow-hidden">
    <div
      className={`w-2.5 h-2.5 rounded-full ${dot} shadow-[0_0_12px_currentColor] flex-shrink-0`}
    />
    <div className="flex-1 min-w-0">
      <p className="text-sm text-slate-300 font-medium truncate">{text}</p>
      <p className="text-[10px] text-slate-500 font-bold uppercase mt-1 tracking-wider">
        {time}
      </p>
    </div>
  </div>
);
const ProgressItem = ({ label, value, percentage, color }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-xs font-bold tracking-widest text-slate-400">
      <span className="uppercase truncate max-w-[70%]">{label}</span>
      <span className="text-slate-200 flex-shrink-0">{value} req</span>
    </div>
    <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden border border-white/10">
      <div
        className={`${color} h-full rounded-full transition-all duration-1000 ease-out`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div
      className=" min-h-screen w-full overflow-x-hidden px-4 sm:px-6 lg:px-1
        py-6 sm:py-8 lg:py-1
        space-y-8 lg:space-y-6
        animate-fadeIn text-white
      "
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <StatCard
          title="Total Calls Today"
          value="127"
          trend="+12%"
          icon={<HiOutlinePhone />}
          color="blue"
        />
        <StatCard
          title="AI-Handled Calls"
          value="98"
          trend="+77%"
          icon={<HiOutlineChip />}
          color="purple"
        />
        <StatCard
          title="Warm Transfer"
          value="23"
          trend="+18%"
          icon={<HiOutlineSwitchHorizontal />}
          color="orange"
        />
        <StatCard
          title="Appointments Booked"
          value="34"
          trend="+8%"
          icon={<HiOutlineCalendar />}
          color="emerald"
        />
        <StatCard
          title="Missed/Failed Calls"
          value="6"
          trend="-3%"
          icon={<HiOutlineXCircle />}
          color="red"
        />
        <StatCard
          title="Avg Call Duration"
          value="3:42"
          trend="+15%"
          icon={<HiOutlineClock />}
          color="indigo"
        />
      </div>
      <div
        className="
          w-full 
          bg-[#0F172B]/40 
          border border-white/5 
          rounded-2xl 
          overflow-hidden
          shadow-lg
        "
      >
        <div className="p-4 sm:p-6 lg:p-8">
          <CallTrendsChart />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <div className="bg-[#0F172B]/60 backdrop-blur-md border border-white/5 p-5 sm:p-6 rounded-2xl shadow-xl overflow-hidden">
          <h2 className="text-xl font-bold text-slate-100 mb-5 sm:mb-6">
            Recent Activity
          </h2>
          <div className="space-y-4">
            <ActivityItem
              dot="bg-emerald-500"
              text="AI booked appointment for iPhone 13 screen repair"
              time="2 min ago"
            />
            <ActivityItem
              dot="bg-orange-500"
              text="Warm transfer to technician - Software issue"
              time="5 min ago"
            />
            <ActivityItem
              dot="bg-emerald-500"
              text="Quote provided for iPad battery replacement"
              time="8 min ago"
            />
            <ActivityItem
              dot="bg-red-500"
              text="Call dropped after 12 seconds"
              time="15 min ago"
            />
          </div>
        </div>
        <div className="bg-[#0F172B]/60 backdrop-blur-md border border-white/5 p-5 sm:p-6 rounded-2xl shadow-xl overflow-hidden">
          <h2 className="text-xl font-bold text-slate-100 mb-5 sm:mb-6">
            Top Repair Requests
          </h2>
          <div className="space-y-5 sm:space-y-6">
            <ProgressItem
              label="Screen Repair"
              value="156"
              percentage={85}
              color="bg-[#0095FF]"
            />
            <ProgressItem
              label="Battery Replacement"
              value="89"
              percentage={65}
              color="bg-[#00C566]"
            />
            <ProgressItem
              label="Back Glass Repair"
              value="67"
              percentage={45}
              color="bg-[#FF5C00]"
            />
            <ProgressItem
              label="Software Issues"
              value="45"
              percentage={30}
              color="bg-[#5D5FEF]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
