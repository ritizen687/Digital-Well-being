import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Play, Square, Pause, Shield, Check } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedAlert from "../components/ui/AnimatedAlert";

const MOCK_APPS = [
  { id: "instagram", name: "Instagram", icon: "📸" },
  { id: "youtube", name: "YouTube", icon: "▶️" },
  { id: "tiktok", name: "TikTok", icon: "🎵" },
  { id: "twitter", name: "Twitter", icon: "🐦" },
  { id: "games", name: "Games", icon: "🎮" },
];

const containerVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } }
};

export default function Focus() {
  const { userData, updateUserData } = useAuth();
  const [duration, setDuration] = useState(25); // minutes
  const [timeLeft, setTimeLeft] = useState(25 * 60); // seconds
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedApps, setSelectedApps] = useState(["instagram", "tiktok"]);
  const [showCompletion, setShowCompletion] = useState(false);

  // Alert State
  const [alert, setAlert] = useState({ isOpen: false, title: "", message: "", type: "info" });

  useEffect(() => {
    let interval = null;
    if (isActive && !isPaused && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      // Timer finished!
      handleComplete();
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, isPaused, timeLeft]);

  useEffect(() => {
    if (!isActive) {
      setTimeLeft(duration * 60);
    }
  }, [duration, isActive]);

  const toggleApp = (id) => {
    if (isActive) return; // Cannot change while running
    if (selectedApps.includes(id)) {
      setSelectedApps(selectedApps.filter(app => app !== id));
    } else {
      setSelectedApps([...selectedApps, id]);
    }
  };

  const startTimer = () => {
    setIsActive(true);
    setIsPaused(false);
    setShowCompletion(false);
    setAlert({
      isOpen: true,
      title: "Focus Mode Engaged",
      message: "Stay focused. You're building discipline.",
      type: "info"
    });
  };

  const pauseTimer = () => setIsPaused(!isPaused);
  
  const stopTimer = () => {
    setIsActive(false);
    setIsPaused(false);
    setTimeLeft(duration * 60);
    setAlert({
      isOpen: true,
      title: "Session Stopped",
      message: "Your focus session was ended early.",
      type: "warning"
    });
  };

  const handleComplete = () => {
    setIsActive(false);
    setShowCompletion(true);
    if (userData) {
      updateUserData({
        points: (userData.points || 0) + 50,
        focusSessions: (userData.focusSessions || 0) + 1
      });
    }
    setAlert({
      isOpen: true,
      title: "Session Complete!",
      message: "+50 Points added to your profile.",
      type: "success"
    });
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const FocusContent = (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      exit="exit"
      className="max-w-4xl mx-auto space-y-6 relative z-10 w-full"
    >
      <div className="flex flex-col gap-2 mb-8 text-center md:text-left">
        <h1 className="text-3xl font-bold tracking-tight">Focus Mode</h1>
        <p className={`transition-colors ${isActive ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
          {isActive ? "“Stay focused. You’re building discipline.”" : "Block distractions and get deep work done."}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Timer Section */}
        <Card noHover className={`flex flex-col border shadow-md transition-colors ${isActive ? 'bg-background/80 backdrop-blur-md border-primary/20' : 'border-primary/20'}`}>
          <CardHeader>
            <CardTitle className="flex flex-col gap-3">
              <span>Pomodoro Timer</span>
              <div className="flex items-center gap-2 flex-wrap">
                {[15, 25, 45, 60].map((mins) => (
                  <Button
                    key={mins}
                    variant={duration === mins ? "default" : "outline"}
                    size="sm"
                    onClick={() => !isActive && setDuration(mins)}
                    disabled={isActive}
                  >
                    {mins}m
                  </Button>
                ))}
                {/* Custom duration input */}
                <div className="flex items-center gap-1 ml-auto">
                  <input
                    type="number"
                    min={1}
                    max={180}
                    value={duration}
                    disabled={isActive}
                    onChange={(e) => {
                      const v = Math.max(1, Math.min(180, Number(e.target.value) || 1));
                      setDuration(v);
                    }}
                    className="w-14 text-center text-sm border border-border rounded-md bg-background text-foreground px-2 py-1 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                  />
                  <span className="text-xs text-muted-foreground">min</span>
                </div>
              </div>
            </CardTitle>
            <CardDescription className={isActive ? 'text-foreground/70' : ''}>Stay focused for the chosen duration</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col items-center justify-center py-8">
            <motion.div 
              key={timeLeft}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className={`text-7xl font-bold tracking-tighter mb-8 font-mono ${isActive && !isPaused ? "text-primary" : "text-muted-foreground"}`}
            >
              {formatTime(timeLeft)}
            </motion.div>

            <AnimatePresence mode="wait">
              {showCompletion ? (
                <motion.div 
                  key="completion"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2 dark:bg-emerald-900/30 dark:text-emerald-400">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold">Session Complete!</h3>
                  <p className="text-muted-foreground">+50 Points earned</p>
                  <Button onClick={() => setShowCompletion(false)} className="w-full mt-4">
                    Start Another
                  </Button>
                </motion.div>
              ) : (
                <motion.div 
                  key="controls"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex justify-center gap-4 w-full px-8"
                >
                  {!isActive ? (
                    <Button size="lg" className="w-full text-lg h-14" onClick={startTimer}>
                      <Play className="w-5 h-5 mr-2" /> Start Focus
                    </Button>
                  ) : (
                    <>
                      <Button size="lg" variant={isPaused ? "default" : "outline"} className="flex-1 h-14" onClick={pauseTimer}>
                        {isPaused ? <Play className="w-5 h-5 mr-2" /> : <Pause className="w-5 h-5 mr-2" />} 
                        {isPaused ? "Resume" : "Pause"}
                      </Button>
                      <Button size="lg" variant="destructive" className="flex-1 h-14" onClick={stopTimer}>
                        <Square className="w-5 h-5 mr-2" /> Stop
                      </Button>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        {/* Blocking Section */}
        <Card noHover className={`transition-all ${isActive ? 'bg-background/80 backdrop-blur-md ring-2 ring-primary ring-offset-2 ring-offset-background' : ''}`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Apps to Block
            </CardTitle>
            <CardDescription className={isActive ? 'text-foreground/70' : ''}>
              {isActive ? "These apps are currently blocked!" : "Select apps to block during your focus session."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {MOCK_APPS.map((app) => {
                const isSelected = selectedApps.includes(app.id);
                return (
                  <motion.button
                    key={app.id}
                    whileHover={!isActive ? { scale: 1.02 } : {}}
                    whileTap={!isActive ? { scale: 0.98 } : {}}
                    disabled={isActive}
                    onClick={() => toggleApp(app.id)}
                    className={`flex items-center justify-between w-full p-3 rounded-lg border transition-all ${
                      isSelected 
                        ? "border-primary bg-primary/10 shadow-sm" 
                        : "border-border bg-card hover:bg-muted"
                    } ${isActive && "opacity-80 cursor-not-allowed"}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{app.icon}</span>
                      <span className="font-medium text-sm">{app.name}</span>
                    </div>
                    {isSelected && (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex items-center justify-center w-5 h-5 rounded-full bg-primary text-primary-foreground"
                      >
                        <Check className="w-3 h-3" />
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </CardContent>
          <CardFooter className="bg-muted/50 rounded-b-xl border-t p-4">
            <p className="text-xs text-muted-foreground w-full text-center">
              {isActive ? "✨ Stay focused! Avoid opening new tabs." : "💡 Tip: Blocking social media improves focus by 40%"}
            </p>
          </CardFooter>
        </Card>
      </div>
    </motion.div>
  );

  return (
    <>
      <AnimatedAlert 
        isOpen={alert.isOpen} 
        onClose={() => setAlert(prev => ({ ...prev, isOpen: false }))}
        title={alert.title}
        message={alert.message}
        type={alert.type}
      />
      
      {/* Static normal view if not active */}
      {!isActive && FocusContent}

      {/* Fullscreen Immersive View if Active */}
      <AnimatePresence>
        {isActive && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto w-full p-6 md:p-12 bg-background"
          >
            {/* Immersive Breathing Background */}
            <motion.div 
              animate={{ opacity: [0.1, 0.4, 0.1] }} 
              transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
              className="absolute inset-0 -z-10 bg-primary pointer-events-none" 
            />
            {FocusContent}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
