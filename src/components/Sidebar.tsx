import { useState } from "react";
import { LayoutDashboard, ArrowLeftRight, BarChart3, DollarSign, ChevronLeft, ChevronRight } from "lucide-react";
import type { UserRole } from "@/lib/data";

export type SidebarPage = "dashboard" | "transactions" | "analytics";

const menuItems: { label: string; icon: any; page: SidebarPage }[] = [
  { label: "Dashboard", icon: LayoutDashboard, page: "dashboard" },
  { label: "Transactions", icon: ArrowLeftRight, page: "transactions" },
  { label: "Analytics", icon: BarChart3, page: "analytics" },
];


interface SidebarProps {
  role: UserRole;
  activePage: SidebarPage;
  onPageChange: (page: SidebarPage) => void;
}

const Sidebar = ({ role, activePage, onPageChange }: SidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`hidden md:flex flex-col bg-sidebar text-sidebar-foreground transition-all duration-300 ${
        collapsed ? "w-[72px]" : "w-[240px]"
      } rounded-2xl p-4 shrink-0`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8 px-1">
        <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center shrink-0">
          <DollarSign className="h-5 w-5 text-primary-foreground" />
        </div>
        {!collapsed && <span className="text-lg font-bold text-sidebar-accent-foreground">Money T</span>}
      </div>

      {/* Menu */}
      {!collapsed && <p className="text-[11px] uppercase tracking-wider text-sidebar-foreground/50 mb-2 px-2">Menu</p>}
      <nav className="flex flex-col gap-1">
        {menuItems.map((item) => (
          <button
            key={item.label}
            onClick={() => onPageChange(item.page)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              activePage === item.page
                ? "bg-primary text-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            }`}
          >
            <item.icon className="h-[18px] w-[18px] shrink-0" />
            {!collapsed && item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto" />

      {/* Footer */}
      <div className="mt-4 flex items-center justify-end">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="h-7 w-7 rounded-lg bg-sidebar-accent flex items-center justify-center text-sidebar-foreground hover:text-sidebar-accent-foreground transition-colors"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
