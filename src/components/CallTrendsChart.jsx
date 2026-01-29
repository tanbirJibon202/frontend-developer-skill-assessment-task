import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
const data = [
  { name: "Mon", calls: 45 },
  { name: "Tue", calls: 65 },
  { name: "Wed", calls: 60 },
  { name: "Thu", calls: 70 },
  { name: "Fri", calls: 85 },
  { name: "Sat", calls: 95 },
  { name: "Sun", calls: 55 },
];
const CallTrendsChart = () => {
  return (
    <div className="glass-card p-6 h-[450px] w-full mt-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-lg font-bold text-white">
            Call Trends - This Week
          </h2>
          <p className="text-xs text-slate-500">Total: 472 calls</p>
        </div>
        <select className="bg-[#0F172B] border border-white/10 text-xs text-slate-300 px-3 py-1 rounded-lg outline-none">
          <option>This Week</option>
        </select>
      </div>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="rgba(255,255,255,0.05)"
            />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0F172B",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
              }}
              itemStyle={{ color: "#3b82f6" }}
            />
            <Area
              type="monotone"
              dataKey="calls"
              stroke="#3b82f6"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorCalls)"
              dot={{ r: 4, fill: "#3b82f6", strokeWidth: 2, stroke: "#020618" }}
              activeDot={{ r: 6, shadow: "0 0 10px #3b82f6" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
export default CallTrendsChart;
