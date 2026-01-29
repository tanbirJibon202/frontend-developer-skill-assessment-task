const StatCard = ({ title, value, trend, icon, color }) => {
  const colorMap = {
    blue: "bg-[#0095FF]",
    purple: "bg-[#C622FF]",
    orange: "bg-[#FF5C00]",
    emerald: "bg-[#00C566]",
    red: "bg-[#FF3B3B]",
    indigo: "bg-[#5D5FEF]",
  };
  return (
    <div className="bg-[#0F172B]/60 backdrop-blur-md border border-white/5 p-6 rounded-2xl flex justify-between items-start">
      <div className="space-y-1">
        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
          {title}
        </p>
        <h3 className="text-3xl font-bold text-white tracking-tight">
          {value}
        </h3>
        <span
          className={`text-[10px] font-bold ${trend?.startsWith("+") ? "text-[#00FFA3]" : "text-red-500"}`}
        >
          {trend}
        </span>
      </div>
      <div
        className={`p-3 ${colorMap[color] || "bg-slate-700"} text-white rounded-xl text-xl shadow-lg shadow-black/20`}
      >
        {icon}
      </div>
    </div>
  );
};
export default StatCard;
