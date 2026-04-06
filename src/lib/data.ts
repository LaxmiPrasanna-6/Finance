export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  type: "income" | "expense";
};

export type UserRole = "admin" | "viewer";

export const transactions: Transaction[] = [
  { id: "1", date: "2026-04-01", description: "Freelance Payment", amount: 3200, category: "Freelance", type: "income" },
  { id: "2", date: "2026-04-02", description: "Grocery Shopping", amount: 145, category: "Food", type: "expense" },
  { id: "3", date: "2026-04-03", description: "Netflix Subscription", amount: 15.99, category: "Entertainment", type: "expense" },
  { id: "4", date: "2026-04-03", description: "Salary Deposit", amount: 5500, category: "Salary", type: "income" },
  { id: "5", date: "2026-04-04", description: "Electric Bill", amount: 89, category: "Utilities", type: "expense" },
  { id: "6", date: "2026-04-05", description: "Restaurant Dinner", amount: 67.50, category: "Food", type: "expense" },
  { id: "7", date: "2026-03-28", description: "Gym Membership", amount: 45, category: "Health", type: "expense" },
  { id: "8", date: "2026-03-25", description: "Client Invoice", amount: 1800, category: "Freelance", type: "income" },
  { id: "9", date: "2026-03-22", description: "Gas Station", amount: 52, category: "Transport", type: "expense" },
  { id: "10", date: "2026-03-20", description: "Online Course", amount: 29.99, category: "Education", type: "expense" },
  { id: "11", date: "2026-03-18", description: "Dividend Income", amount: 320, category: "Investment", type: "income" },
  { id: "12", date: "2026-03-15", description: "Internet Bill", amount: 65, category: "Utilities", type: "expense" },
];

export const balanceTrend = [
  { month: "Oct", balance: 8200, income: 5800, expenses: 3200 },
  { month: "Nov", balance: 9100, income: 6200, expenses: 3500 },
  { month: "Dec", balance: 8500, income: 5500, expenses: 4100 },
  { month: "Jan", balance: 9800, income: 7000, expenses: 3700 },
  { month: "Feb", balance: 10500, income: 6800, expenses: 3100 },
  { month: "Mar", balance: 11200, income: 7500, expenses: 3800 },
];

export const categorySpending = [
  { name: "Food", value: 212.50, fill: "hsl(var(--chart-1))" },
  { name: "Utilities", value: 154, fill: "hsl(var(--chart-2))" },
  { name: "Entertainment", value: 15.99, fill: "hsl(var(--chart-3))" },
  { name: "Transport", value: 52, fill: "hsl(var(--chart-4))" },
  { name: "Health", value: 45, fill: "hsl(var(--chart-5))" },
  { name: "Education", value: 29.99, fill: "hsl(var(--warning))" },
];

export const categories = ["All", "Food", "Utilities", "Entertainment", "Transport", "Health", "Education", "Freelance", "Salary", "Investment"];
