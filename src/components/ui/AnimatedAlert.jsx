import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useEffect } from "react";

export default function AnimatedAlert({ 
  isOpen, 
  onClose, 
  title, 
  message, 
  type = "info", // "info", "success", "warning", "error"
  duration = 5000 
}) {
  
  useEffect(() => {
    if (isOpen && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, duration, onClose]);

  const icons = {
    info: <Info className="w-5 h-5 text-blue-500" />,
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
    warning: <AlertCircle className="w-5 h-5 text-amber-500" />,
    error: <AlertCircle className="w-5 h-5 text-red-500" />
  };

  const bgColors = {
    info: "bg-blue-500/10 border-blue-500/20",
    success: "bg-emerald-500/10 border-emerald-500/20",
    warning: "bg-amber-500/10 border-amber-500/20",
    error: "bg-red-500/10 border-red-500/20"
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="fixed bottom-6 right-6 z-[100] max-w-sm"
        >
          <div className={`flex items-start gap-3 p-4 rounded-xl border shadow-lg backdrop-blur-md ${bgColors[type]}`}>
            <div className="shrink-0 mt-0.5">
              {icons[type]}
            </div>
            <div className="flex-1 mr-4">
              {title && <h4 className="text-sm font-semibold">{title}</h4>}
              {message && <p className="text-sm opacity-90">{message}</p>}
            </div>
            <button 
              onClick={onClose}
              className="shrink-0 p-1 opacity-50 hover:opacity-100 transition-opacity rounded-md hover:bg-black/5 dark:hover:bg-white/5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
