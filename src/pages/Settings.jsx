import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { useAuth } from "../contexts/AuthContext";
import { motion } from "framer-motion";
import {
  User, Bell, Moon, Sun, Shield, Trash2, Save, Check, Palette
} from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } }
};
const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

function Toggle({ checked, onChange }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none ${
        checked ? "bg-primary" : "bg-muted"
      }`}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={`inline-block h-4 w-4 rounded-full bg-white shadow-md ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

function SettingRow({ label, description, children }) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-border last:border-0">
      <div className="space-y-0.5">
        <p className="text-sm font-medium">{label}</p>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
      <div className="ml-4 shrink-0">{children}</div>
    </div>
  );
}

export default function Settings() {
  const { userData, logout } = useAuth();

  const [notifications, setNotifications] = useState({
    screenTimeAlert: true,
    focusReminder: true,
    weeklyReport: false,
    goalReached: true,
  });

  const [privacy, setPrivacy] = useState({
    analyticsSharing: false,
    crashReports: true,
  });

  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    await new Promise(r => setTimeout(r, 600));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="max-w-3xl mx-auto space-y-6"
    >
      <motion.div variants={itemVariants} className="flex flex-col gap-2 mb-2">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences.</p>
      </motion.div>

      {/* Profile */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <User className="w-4 h-4 text-primary" /> Profile
            </CardTitle>
            <CardDescription>Your account information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
                {userData?.email?.charAt(0).toUpperCase() || "U"}
              </div>
              <div>
                <p className="font-medium">{userData?.email?.split("@")[0] || "User"}</p>
                <p className="text-sm text-muted-foreground">{userData?.email || "guest@example.com"}</p>
                <div className="flex gap-2 mt-1">
                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                    {userData?.points || 0} pts
                  </span>
                  <span className="text-xs bg-amber-500/10 text-amber-600 px-2 py-0.5 rounded-full font-medium dark:text-amber-400">
                    🔥 {userData?.streak || 0} day streak
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Notifications */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Bell className="w-4 h-4 text-primary" /> Notifications
            </CardTitle>
            <CardDescription>Control what alerts you receive</CardDescription>
          </CardHeader>
          <CardContent>
            <SettingRow
              label="Screen Time Alerts"
              description="Notify when nearing your daily limit"
            >
              <Toggle
                checked={notifications.screenTimeAlert}
                onChange={(v) => setNotifications(p => ({ ...p, screenTimeAlert: v }))}
              />
            </SettingRow>
            <SettingRow
              label="Focus Reminders"
              description="Periodic reminders to start a focus session"
            >
              <Toggle
                checked={notifications.focusReminder}
                onChange={(v) => setNotifications(p => ({ ...p, focusReminder: v }))}
              />
            </SettingRow>
            <SettingRow
              label="Weekly Report"
              description="Get a summary of your week every Sunday"
            >
              <Toggle
                checked={notifications.weeklyReport}
                onChange={(v) => setNotifications(p => ({ ...p, weeklyReport: v }))}
              />
            </SettingRow>
            <SettingRow
              label="Goal Reached"
              description="Celebrate when you hit your targets"
            >
              <Toggle
                checked={notifications.goalReached}
                onChange={(v) => setNotifications(p => ({ ...p, goalReached: v }))}
              />
            </SettingRow>
          </CardContent>
        </Card>
      </motion.div>

      {/* Appearance */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Palette className="w-4 h-4 text-primary" /> Appearance
            </CardTitle>
            <CardDescription>Customize the look of your dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <p className="text-sm font-medium mb-3">Theme</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "light", label: "Light", icon: Sun },
                  { id: "dark", label: "Dark", icon: Moon },
                  { id: "system", label: "System", icon: Palette },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl border-2 border-border hover:border-primary/40 transition-colors text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    <Icon className="w-5 h-5" />
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Privacy */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Shield className="w-4 h-4 text-primary" /> Privacy
            </CardTitle>
            <CardDescription>Control your data and privacy settings</CardDescription>
          </CardHeader>
          <CardContent>
            <SettingRow
              label="Anonymous Analytics"
              description="Help improve the app by sharing usage data"
            >
              <Toggle
                checked={privacy.analyticsSharing}
                onChange={(v) => setPrivacy(p => ({ ...p, analyticsSharing: v }))}
              />
            </SettingRow>
            <SettingRow
              label="Crash Reports"
              description="Automatically send bug reports"
            >
              <Toggle
                checked={privacy.crashReports}
                onChange={(v) => setPrivacy(p => ({ ...p, crashReports: v }))}
              />
            </SettingRow>
          </CardContent>
        </Card>
      </motion.div>

      {/* Danger Zone */}
      <motion.div variants={itemVariants}>
        <Card className="border-destructive/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base text-destructive">
              <Trash2 className="w-4 h-4" /> Danger Zone
            </CardTitle>
            <CardDescription>Irreversible actions — proceed with caution</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline" className="border-destructive/40 text-destructive hover:bg-destructive/10 flex-1">
              Clear All Data
            </Button>
            <Button variant="destructive" onClick={logout} className="flex-1">
              Sign Out
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Save */}
      <motion.div variants={itemVariants}>
        <Button className="w-full" size="lg" onClick={handleSave}>
          {saved ? (
            <><Check className="w-4 h-4 mr-2" /> Saved!</>
          ) : (
            <><Save className="w-4 h-4 mr-2" /> Save Settings</>
          )}
        </Button>
      </motion.div>
    </motion.div>
  );
}
