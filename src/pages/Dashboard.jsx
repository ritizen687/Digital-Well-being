import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer } from 'recharts';
import { Target, Clock, Activity, Zap, TrendingUp, TrendingDown } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getChartColors, CHART_COLORS } from "../lib/chartColors";

const mockUsageData = [
  { name: 'Mon', minutes: 120 },
  { name: 'Tue', minutes: 180 },
  { name: 'Wed', minutes: 150 },
  { name: 'Thu', minutes: 210 },
  { name: 'Fri', minutes: 160 },
  { name: 'Sat', minutes: 240 },
  { name: 'Sun', minutes: 190 },
];

const mockAppUsage = [
  { app: "Instagram", minutes: 120, hex: "#ec4899" },
  { app: "YouTube", minutes: 90, hex: "#ef4444" },
  { app: "VS Code", minutes: 180, hex: "#3b82f6" },
  { app: "Twitter", minutes: 45, hex: "#0ea5e9" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

function AnimatedCounter({ value, duration = 1 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / (duration * 1000);

      if (progress < 1) {
        setCount(Math.floor(value * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration]);

  return <span>{count}</span>;
}

function CustomBarTooltip({ active, payload, label }) {
  const colors = getChartColors();
  if (!active || !payload?.length) return null;
  const val = payload[0].value;
  const h = Math.floor(val / 60);
  const m = val % 60;
  return (
    <div
      style={{
        backgroundColor: colors.bg,
        border: `1px solid ${colors.border}`,
        borderRadius: "10px",
        padding: "10px 14px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        minWidth: 100,
      }}
    >
      <p style={{ color: colors.text, fontSize: 11, marginBottom: 4, fontWeight: 600 }}>
        {label}
      </p>
      <p style={{ color: CHART_COLORS.primary, fontSize: 18, fontWeight: 700, margin: 0 }}>
        {h > 0 ? `${h}h ` : ""}{m}m
      </p>
    </div>
  );
}

export default function Dashboard() {
  const { userData } = useAuth();
  const [activeBar, setActiveBar] = useState(null);

  const totalMinutesToday = mockAppUsage.reduce((acc, curr) => acc + curr.minutes, 0);
  const hours = Math.floor(totalMinutesToday / 60);
  const minutes = totalMinutesToday % 60;
  const colors = getChartColors();

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's your digital well-being overview.</p>
      </motion.div>

      {/* Smart Insight Banner */}
      <motion.div variants={itemVariants}>
        <Card className="bg-primary text-primary-foreground border-none shadow-md overflow-hidden relative">
          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"
          />
          <CardContent className="p-6 flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Smart Insight</h3>
              <p className="text-primary-foreground/80 text-sm mt-1">
                You've spent 2 hours on social media today. Try starting a 25-minute focus session to balance it out!
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-3">
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Screen Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                <AnimatedCounter value={hours} />h <AnimatedCounter value={minutes} />m
              </div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <TrendingDown className="w-3 h-3 text-emerald-500" />
                <span className="text-emerald-500 font-medium">12% less</span> than yesterday
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Focus Time</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1h 45m</div>
              <p className="text-xs text-muted-foreground mt-1">
                {userData?.focusSessions || 0} sessions completed today
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Productivity Score</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                <AnimatedCounter value={85} />/100
              </div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-emerald-500" />
                <span className="text-emerald-500 font-medium">+5%</span> from last week
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Bar Chart */}
        <motion.div variants={itemVariants} className="col-span-full lg:col-span-4 h-full">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Weekly Screen Time</CardTitle>
              <CardDescription>Your daily minutes spent across all devices</CardDescription>
            </CardHeader>
            <CardContent className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={mockUsageData}
                  onMouseLeave={() => setActiveBar(null)}
                  barCategoryGap="30%"
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={colors.grid} />
                  <XAxis dataKey="name" stroke={colors.text} fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke={colors.text} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}m`} />
                  <Tooltip content={<CustomBarTooltip />} cursor={false} />
                  <Bar
                    dataKey="minutes"
                    radius={[6, 6, 0, 0]}
                    onMouseEnter={(_, index) => setActiveBar(index)}
                  >
                    {mockUsageData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={activeBar === index ? "#6366f1" : CHART_COLORS.primary}
                        fillOpacity={activeBar !== null && activeBar !== index ? 0.4 : 1}
                        style={{ transition: "fill 0.15s ease, fill-opacity 0.15s ease" }}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* App Usage */}
        <motion.div variants={itemVariants} className="col-span-full lg:col-span-3 h-full">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>App Usage Today</CardTitle>
              <CardDescription>Where your time went</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-5">
                {mockAppUsage.map((item, i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.hex }} />
                        <span className="font-medium">{item.app}</span>
                      </div>
                      <span className="text-muted-foreground tabular-nums">
                        {Math.floor(item.minutes / 60) > 0 ? `${Math.floor(item.minutes / 60)}h ` : ""}
                        {item.minutes % 60}m
                      </span>
                    </div>
                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(item.minutes / totalMinutesToday) * 100}%` }}
                        transition={{ duration: 0.9, delay: 0.2 + (i * 0.1), ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.hex }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
