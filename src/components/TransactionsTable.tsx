import { useState, useMemo } from "react";
import { Search, Plus, Pencil, Trash2, ArrowUpDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { categories, type UserRole, type Transaction } from "@/lib/data";
import TransactionDialog from "./TransactionDialog";

type SortKey = "date" | "amount" | "category";

interface TransactionsTableProps {
  role: UserRole;
  transactions: Transaction[];
  onAdd: (t: Omit<Transaction, "id">) => void;
  onEdit: (id: string, t: Omit<Transaction, "id">) => void;
  onDelete: (id: string) => void;
}

const TransactionsTable = ({ role, transactions, onAdd, onEdit, onDelete }: TransactionsTableProps) => {
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [filterType, setFilterType] = useState<"all" | "income" | "expense">("all");
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortAsc, setSortAsc] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  const filtered = useMemo(() => {
    let list = [...(transactions || [])];
    if (search) list = list.filter((t) => t.description.toLowerCase().includes(search.toLowerCase()));
    if (filterCat !== "All") list = list.filter((t) => t.category === filterCat);
    if (filterType !== "all") list = list.filter((t) => t.type === filterType);
    list.sort((a, b) => {
      const v = sortKey === "date" ? a.date.localeCompare(b.date) : sortKey === "amount" ? a.amount - b.amount : a.category.localeCompare(b.category);
      return sortAsc ? v : -v;
    });
    return list;
  }, [transactions, search, filterCat, filterType, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
  };

  const handleSave = (data: Omit<Transaction, "id">) => {
    if (editingTx) {
      onEdit(editingTx.id, data);
    } else {
      onAdd(data);
    }
    setEditingTx(null);
  };

  const openAdd = () => { setEditingTx(null); setDialogOpen(true); };
  const openEdit = (t: Transaction) => { setEditingTx(t); setDialogOpen(true); };

  return (
    <div className="glass-card rounded-xl p-5 mt-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <h2 className="text-base font-semibold text-foreground">Transactions</h2>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-8 h-9 text-sm w-full sm:w-[180px]" />
          </div>
          <Select value={filterCat} onValueChange={setFilterCat}>
            <SelectTrigger className="h-9 text-sm w-[120px]"><SelectValue /></SelectTrigger>
            <SelectContent>{categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
          </Select>
          <Select value={filterType} onValueChange={(v) => setFilterType(v as any)}>
            <SelectTrigger className="h-9 text-sm w-[110px]"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="income">Income</SelectItem>
              <SelectItem value="expense">Expense</SelectItem>
            </SelectContent>
          </Select>
          {role === "admin" && (
            <Button size="sm" className="h-9 gap-1.5" onClick={openAdd}>
              <Plus className="h-4 w-4" /> Add
            </Button>
          )}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="text-left py-3 px-2 font-medium cursor-pointer select-none" onClick={() => toggleSort("date")}>
                <span className="inline-flex items-center gap-1">Date <ArrowUpDown className="h-3 w-3" /></span>
              </th>
              <th className="text-left py-3 px-2 font-medium">Description</th>
              <th className="text-left py-3 px-2 font-medium cursor-pointer select-none" onClick={() => toggleSort("category")}>
                <span className="inline-flex items-center gap-1">Category <ArrowUpDown className="h-3 w-3" /></span>
              </th>
              <th className="text-left py-3 px-2 font-medium">Type</th>
              <th className="text-right py-3 px-2 font-medium cursor-pointer select-none" onClick={() => toggleSort("amount")}>
                <span className="inline-flex items-center gap-1 justify-end">Amount <ArrowUpDown className="h-3 w-3" /></span>
              </th>
              {role === "admin" && <th className="text-right py-3 px-2 font-medium">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={role === "admin" ? 6 : 5} className="py-12 text-center text-muted-foreground">No transactions found.</td></tr>
            ) : (
              filtered.map((t) => (
                <tr key={t.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-2 text-muted-foreground">{new Date(t.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</td>
                  <td className="py-3 px-2 font-medium text-foreground">{t.description}</td>
                  <td className="py-3 px-2"><Badge variant="secondary" className="font-normal">{t.category}</Badge></td>
                  <td className="py-3 px-2">
                    <Badge variant="outline" className={t.type === "income" ? "text-success border-success/30" : "text-destructive border-destructive/30"}>
                      {t.type}
                    </Badge>
                  </td>
                  <td className={`py-3 px-2 text-right font-semibold ${t.type === "income" ? "text-success" : "text-destructive"}`}>
                    {t.type === "income" ? "+" : "-"}${t.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                  {role === "admin" && (
                    <td className="py-3 px-2 text-right">
                      <div className="inline-flex gap-1">
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => openEdit(t)}><Pencil className="h-3.5 w-3.5" /></Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => onDelete(t.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <TransactionDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSave={handleSave}
        transaction={editingTx}
      />
    </div>
  );
};

export default TransactionsTable;
