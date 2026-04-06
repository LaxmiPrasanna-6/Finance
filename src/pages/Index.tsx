import { useState, useEffect } from "react";
import TopNav from "@/components/TopNav";
import Sidebar from "@/components/Sidebar";
import type { SidebarPage } from "@/components/Sidebar";
import SummaryCards from "@/components/SummaryCards";
import BalanceChart from "@/components/BalanceChart";
import SpendingPie from "@/components/SpendingPie";
import TransactionsTable from "@/components/TransactionsTable";
import InsightsSection from "@/components/InsightsSection";
import { transactions as initialTransactions, type Transaction, type UserRole } from "@/lib/data";

const Index = () => {
  const [role, setRole] = useState<UserRole>("admin");
  const [dark, setDark] = useState(false);
  const [txList, setTxList] = useState<Transaction[]>(initialTransactions);
  const [activePage, setActivePage] = useState<SidebarPage>("dashboard");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const handleAdd = (data: Omit<Transaction, "id">) => {
    const newTx: Transaction = { ...data, id: crypto.randomUUID() };
    setTxList((prev) => [newTx, ...prev]);
  };

  const handleEdit = (id: string, data: Omit<Transaction, "id">) => {
    setTxList((prev) => prev.map((t) => (t.id === id ? { ...data, id } : t)));
  };

  const handleDelete = (id: string) => {
    setTxList((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-background flex p-3 md:p-4 gap-4 transition-colors">
      <Sidebar role={role} activePage={activePage} onPageChange={setActivePage} />
      <main className="flex-1 min-w-0 overflow-auto">
        <TopNav role={role} onRoleChange={setRole} darkMode={dark} onToggleDark={() => setDark(!dark)} />

        {activePage === "dashboard" && (
          <>
            <SummaryCards />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <BalanceChart />
              <SpendingPie />
            </div>
            <TransactionsTable
              role={role}
              transactions={txList}
              onAdd={handleAdd}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
            <InsightsSection />
          </>
        )}

        {activePage === "transactions" && (
          <TransactionsTable
            role={role}
            transactions={txList}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}

        {activePage === "analytics" && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <BalanceChart />
              <SpendingPie />
            </div>
            <InsightsSection />
          </>
        )}
      </main>
    </div>
  );
};

export default Index;
