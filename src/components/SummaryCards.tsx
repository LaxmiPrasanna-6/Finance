import { Wallet, TrendingUp, TrendingDown, CreditCard } from "lucide-react";

const cards = [
  { label: "Total Income", value: "$8,500", change: "+3.5%", icon: TrendingUp, barColor: "bg-success", color: "text-success" },
  { label: "Total Spending", value: "$3,500", change: "-6.7%", icon: TrendingDown, barColor: "bg-warning", color: "text-warning" },
  { label: "Spending Goal", value: "$9,254", change: "+4.1%", icon: Wallet, barColor: "bg-primary", color: "text-primary" },
  { label: "Total Transactions", value: "$17,000", change: "+8.6%", icon: CreditCard, barColor: "bg-destructive", color: "text-destructive" },
];

const SummaryCards = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
    {cards.map((c) => (
      <div key={c.label} className="glass-card rounded-xl overflow-hidden hover:shadow-md transition-shadow">
        <div className={`h-1 ${c.barColor}`} />
        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-muted-foreground">{c.label}</p>
            <div className={`h-8 w-8 rounded-lg ${c.barColor}/10 flex items-center justify-center`}>
              <c.icon className={`h-4 w-4 ${c.color}`} />
            </div>
          </div>
          <p className="text-2xl font-bold text-foreground">{c.value}</p>
          <p className={`text-xs mt-1 ${c.color}`}>{c.change} <span className="text-muted-foreground">from last month</span></p>
        </div>
      </div>
    ))}
  </div>
);

export default SummaryCards;
