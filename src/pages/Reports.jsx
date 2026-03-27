import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';
import { motion } from "framer-motion";
import { getChartColors, CHART_COLORS } from "../lib/chartColors";
import { useState } from "react";

const mockDailyData = [
  { name: 'Mon', Social: 120, Productivity: 180, Entertainment: 60 },
  { name: 'Tue', Social: 90,  Productivity: 210, Entertainment: 45 },
  { name: 'Wed', Social: 150, Productivity: 150, Entertainment: 90 },
  { name: 'Thu', Social: 100, Productivity: 240, Entertainment: 30 },
  { name: 'Fri', Social: 140, Productivity: 160, Entertainment: 120 },
  { name: 'Sat', Social: 200, Productivity: 60,  Entertainment: 180 },
  { name: 'Sun', Social: 180, Productivity: 90,  Entertainment: 150 },
];

const mockTrendsData = [
  { week: 'Week 1', avgTime: 320 },
  { week: 'Week 2', avgTime: 300 },
  { week: 'Week 3', avgTime: 280 },
  { week: 'Week 4', avgTime: 250 },
  { week: 'Week 5', avgTime: 260 },
];

const SERIES_COLORS = {
  Social: CHART_COLORS.social,
  Productivity: CHART_COLORS.productivity,
  Entertainment: CHART_COLORS.entertainment,
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

function CustomGroupedTooltip({ active, payload, label }) {
  const colors = getChartColors();
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        backgroundColor: colors.bg,
        border: `1px solid ${colors.border}`,
        borderRadius: "10px",
        padding: "10px 14px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        minWidth: 140,
      }}
    >
      <p style={{ color: colors.text, fontSize: 11, marginBottom: 8, fontWeight: 700 }}>{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} style={{ display: "flex", justifyContent: "space-between", gap: 16, marginBottom: 4 }}>
          <span style={{ color: entry.fill, fontSize: 12, fontWeight: 600 }}>{entry.name}</span>
          <span style={{ color: colors.text, fontSize: 12, fontWeight: 700 }}>{entry.value}m</span>
        </div>
      ))}
    </div>
  );
}

function CustomLineTrendTooltip({ active, payload, label }) {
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
      }}
    >
      <p style={{ color: colors.text, fontSize: 11, marginBottom: 4, fontWeight: 600 }}>{label}</p>
      <p style={{ color: CHART_COLORS.productivity, fontSize: 18, fontWeight: 700, margin: 0 }}>
        {h > 0 ? `${h}h ` : ""}{m}m avg/day
      </p>
    </div>
  );
}

function CustomLegend({ payload }) {
  return (
    <div className="flex flex-wrap justify-center gap-4 pt-4">
      {payload.map((entry) => (
        <div key={entry.value} className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-xs text-muted-foreground font-medium">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function Reports() {
  const colors = getChartColors();
  const [activeBar, setActiveBar] = useState(null);

  // Weekly summary stats
  const totalSocial = mockDailyData.reduce((a, d) => a + d.Social, 0);
  const totalProd = mockDailyData.reduce((a, d) => a + d.Productivity, 0);
  const totalEnt = mockDailyData.reduce((a, d) => a + d.Entertainment, 0);
  const total = totalSocial + totalProd + totalEnt;

  const summaryStats = [
    { label: "Social", value: totalSocial, color: SERIES_COLORS.Social, pct: Math.round((totalSocial / total) * 100) },
    { label: "Productivity", value: totalProd, color: SERIES_COLORS.Productivity, pct: Math.round((totalProd / total) * 100) },
    { label: "Entertainment", value: totalEnt, color: SERIES_COLORS.Entertainment, pct: Math.round((totalEnt / total) * 100) },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Analytics & Reports</h1>
        <p className="text-muted-foreground">Detailed breakdown of your digital habits over time.</p>
      </motion.div>

      {/* Summary stat pills */}
      <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4">
        {summaryStats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                <span className="text-sm font-medium">{s.label}</span>
              </div>
              <div className="text-xl font-bold">
                {Math.floor(s.value / 60)}h {s.value % 60}m
              </div>
              <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${s.pct}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: s.color }}
                />
              </div>
              <span className="text-xs text-muted-foreground">{s.pct}% of total</span>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Grouped bar chart */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Daily Usage by Category</CardTitle>
            <CardDescription>Minutes spent per category each day this week</CardDescription>
          </CardHeader>
          <CardContent className="h-[380px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={mockDailyData}
                barCategoryGap="20%"
                barGap={3}
                onMouseLeave={() => setActiveBar(null)}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={colors.grid} />
                <XAxis dataKey="name" stroke={colors.text} tickLine={false} axisLine={false} fontSize={12} />
                <YAxis stroke={colors.text} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}m`} fontSize={12} />
                <Tooltip content={<CustomGroupedTooltip />} cursor={{ fill: colors.cursor, opacity: 0.4, radius: 4 }} />
                <Legend content={<CustomLegend />} />
                {["Social", "Productivity", "Entertainment"].map((key) => (
                  <Bar key={key} dataKey={key} fill={SERIES_COLORS[key]} radius={[4, 4, 0, 0]} maxBarSize={22} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Weekly trend line chart */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Weekly Screen Time Trends</CardTitle>
            <CardDescription>Average daily screen time per week — trending downward 📉</CardDescription>
          </CardHeader>
          <CardContent className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockTrendsData} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
                <defs>
                  <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={CHART_COLORS.productivity} />
                    <stop offset="100%" stopColor={CHART_COLORS.social} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={colors.grid} />
                <XAxis dataKey="week" stroke={colors.text} tickLine={false} axisLine={false} fontSize={12} />
                <YAxis stroke={colors.text} tickLine={false} axisLine={false} fontSize={12} tickFormatter={(v) => `${Math.floor(v / 60)}h`} />
                <Tooltip content={<CustomLineTrendTooltip />} cursor={{ stroke: colors.border, strokeWidth: 1, strokeDasharray: "4 2" }} />
                <Line
                  type="monotone"
                  dataKey="avgTime"
                  stroke="url(#lineGradient)"
                  strokeWidth={3}
                  dot={{ r: 5, fill: CHART_COLORS.productivity, strokeWidth: 2, stroke: colors.bg }}
                  activeDot={{ r: 7, fill: CHART_COLORS.social, stroke: colors.bg, strokeWidth: 2 }}
                  animationDuration={1200}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
