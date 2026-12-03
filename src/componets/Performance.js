import React from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

export default function PerfChart({ data, dataKey = "clicks", color = "#8B5CF6", label = "Clics" }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id={`grad-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.45} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="date" tick={{ fill: "#6B7280", fontSize: 11 }} tickFormatter={(d) => d?.slice(5)} minTickGap={24} />
        <YAxis tick={{ fill: "#6B7280", fontSize: 11 }} allowDecimals={false} />
        <Tooltip contentStyle={{ background: "#12131A", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#fff" }}
          labelStyle={{ color: "#9CA3AF" }} formatter={(v) => [v, label]} />
        <Area type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} fill={`url(#grad-${dataKey})`} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
