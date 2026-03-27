import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Timer, 
  BarChart2, 
  Target, 
  Settings,
  LogOut
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

export default function Sidebar() {
  const { logout, userData } = useAuth();
  const location = useLocation();

  const navItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Focus Mode", path: "/focus", icon: Timer },
    { name: "Reports", path: "/reports", icon: BarChart2 },
    { name: "Goals", path: "/goals", icon: Target },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <aside className="w-64 border-r border-border bg-card shrink-0 flex-col hidden md:flex">
      <div className="h-16 flex items-center px-6 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold">
            DW
          </div>
          <span className="font-semibold text-lg tracking-tight">WellBeing</span>
        </div>
      </div>

      <div className="flex-1 py-6 px-4 flex flex-col gap-2 relative">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`relative flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors z-10
                ${isActive 
                  ? "text-primary-foreground" 
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                }`
              }
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-primary rounded-md -z-10"
                  initial={false}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <item.icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          );
        })}
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-3 py-2 mb-4">
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm font-medium">
            {userData?.email?.charAt(0).toUpperCase() || "U"}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium leading-none">{userData?.email?.split('@')[0] || "User"}</span>
            <span className="text-xs text-muted-foreground mt-1 text-nowrap w-32 truncate">{userData?.email}</span>
          </div>
        </div>
        <button 
          onClick={logout}
          className="flex w-full items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Log out
        </button>
      </div>
    </aside>
  );
}
