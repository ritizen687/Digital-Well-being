import { Moon, Sun, Menu, Bell } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

export default function Header({ toggleDarkMode, isDarkMode }) {
  const { userData } = useAuth();
  
  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6 shrink-0 z-20">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-muted-foreground hover:text-foreground">
          <Menu className="w-5 h-5" />
        </button>
        <span className="text-sm font-medium text-muted-foreground hidden sm:inline-block">
          Good to see you, {userData?.email?.split('@')[0] || "User"}! 👋
        </span>
      </div>

      <div className="flex items-center gap-3">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/50 border border-border text-xs font-medium"
        >
          <span className="text-amber-500">🔥</span>
          <span>{userData?.streak || 0} Day Streak</span>
        </motion.div>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-9 h-9 flex items-center justify-center rounded-full text-muted-foreground hover:bg-muted transition-colors relative"
        >
          <Bell className="w-5 h-5" />
          <motion.span 
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2, repeatType: "reverse" }}
            className="absolute top-2 right-2 w-2 h-2 rounded-full bg-destructive border-2 border-card"
          />
        </motion.button>

        <motion.button 
          onClick={toggleDarkMode}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-9 h-9 flex items-center justify-center rounded-full text-muted-foreground hover:bg-muted transition-colors overflow-hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={isDarkMode ? "dark" : "light"}
              initial={{ y: -20, opacity: 0, rotate: -45 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: 20, opacity: 0, rotate: 45 }}
              transition={{ duration: 0.2 }}
              className="absolute"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.div>
          </AnimatePresence>
        </motion.button>
      </div>
    </header>
  );
}
