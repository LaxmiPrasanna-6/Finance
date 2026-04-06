import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { balanceTrend } from "@/lib/data";

const BalanceChart = () => (
  <div className="glass-card rounded-xl p-5">
    <h2 className="text-base font-semibold text-foreground mb-4">Balance Trend</h2>
    <div className="h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={balanceTrend}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
          <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "0.5rem",
              fontSize: 13,
            }}
          />
          <Legend />
          <Line type="monotone" dataKey="income" stroke="hsl(var(--success))" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="expenses" stroke="hsl(var(--warning))" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="balance" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default BalanceChart;
