import { TrendingUp, BarChart3, PiggyBank } from "lucide-react";

const insights = [
  {
    title: "Top Spending Category",
    value: "Food — $212.50",
    detail: "31% of total expenses this month",
    icon: BarChart3,
    color: "text-warning",
    bg: "bg-warning/10",
  },
  {
    title: "Monthly Comparison",
    value: "+8.2% Income",
    detail: "Compared to last month's earnings",
    icon: TrendingUp,
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    title: "Savings Rate",
    value: "67%",
    detail: "You saved $7,200 this month",
    icon: PiggyBank,
    color: "text-primary",
    bg: "bg-accent",
  },
];

const InsightsSection = () => (
  <div className="mt-6">
    <h2 className="text-base font-semibold text-foreground mb-4">Insights</h2>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {insights.map((i) => (
        <div key={i.title} className="glass-card rounded-xl p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-3">
            <div className={`h-10 w-10 rounded-lg ${i.bg} flex items-center justify-center`}>
              <i.icon className={`h-5 w-5 ${i.color}`} />
            </div>
            <p className="text-sm text-muted-foreground">{i.title}</p>
          </div>
          <p className="text-lg font-bold text-foreground">{i.value}</p>
          <p className="text-xs text-muted-foreground mt-1">{i.detail}</p>
        </div>
      ))}
    </div>
  </div>
);

export default InsightsSection;
