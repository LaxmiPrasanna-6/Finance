import { DollarSign, Moon, Sun } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { UserRole } from "@/lib/data";

interface TopNavProps {
  role: UserRole;
  onRoleChange: (role: UserRole) => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

const TopNav = ({ role, onRoleChange, darkMode, onToggleDark }: TopNavProps) => (
  <header className="flex items-center justify-between px-6 py-4 glass-card rounded-xl mb-6">
    <div className="flex items-center gap-3">
      <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
        <DollarSign className="h-5 w-5 text-primary-foreground" />
      </div>
      <h1 className="text-xl font-bold text-foreground">Finance Dashboard</h1>
    </div>
    <div className="flex items-center gap-3">
      <Select value={role} onValueChange={(v) => onRoleChange(v as UserRole)}>
        <SelectTrigger className="w-[130px] h-9 text-sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="admin">Admin</SelectItem>
          <SelectItem value="viewer">Viewer</SelectItem>
        </SelectContent>
      </Select>
      <Button variant="ghost" size="icon" className="h-9 w-9" onClick={onToggleDark}>
        {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </Button>
      <Avatar className="h-9 w-9">
        <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">EC</AvatarFallback>
      </Avatar>
    </div>
  </header>
);

export default TopNav;
