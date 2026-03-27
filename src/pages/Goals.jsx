import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { useAuth } from "../contexts/AuthContext";
import { Target, Trophy, Flame, Save } from "lucide-react";

export default function Goals() {
  const { userData, updateUserData } = useAuth();
  const [dailyLimit, setDailyLimit] = useState(240); // 4 hours in minutes
  const [saving, setSaving] = useState(false);

  // Mock today usage
  const minutesUsed = 120 + 90 + 45; // From dashboard mock (255 mins total)
  // Let's assume dailyLimit is used
  const progressPercent = Math.min((minutesUsed / dailyLimit) * 100, 100);
  const isOverLimit = minutesUsed > dailyLimit;

  const handleSave = async () => {
    setSaving(true);
    // Pretend to save goal to DB (or actually save simple goal to user record)
    await new Promise(r => setTimeout(r, 800));
    setSaving(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col gap-2 mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Goals & Habits</h1>
        <p className="text-muted-foreground">Set your limits and track your achievements.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Goal Setting */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" /> Goal Setting
            </CardTitle>
            <CardDescription>Configure your daily screen time limits</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm font-medium">
                <label htmlFor="limit">Daily Screen Time Limit</label>
                <span className="text-primary">{Math.floor(dailyLimit / 60)}h {dailyLimit % 60}m</span>
              </div>
              <input 
                id="limit"
                type="range" 
                min="60" 
                max="720" 
                step="30"
                value={dailyLimit}
                onChange={(e) => setDailyLimit(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>1h</span>
                <span>12h</span>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-border">
              <div className="flex justify-between text-sm">
                <span>Today's Usage</span>
                <span className={`font-medium ${isOverLimit ? "text-destructive" : ""}`}>
                  {Math.floor(minutesUsed / 60)}h {minutesUsed % 60}m / {Math.floor(dailyLimit / 60)}h
                </span>
              </div>
              <div className="h-3 w-full bg-secondary rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 flex items-center justify-end px-1 ${isOverLimit ? "bg-destructive" : "bg-primary"}`} 
                  style={{ width: `${progressPercent}%` }}
                >
                  {progressPercent > 10 && <span className="text-[10px] text-primary-foreground font-bold">{Math.round(progressPercent)}%</span>}
                </div>
              </div>
              {isOverLimit && (
                <p className="text-xs text-destructive mt-1">You've exceeded your daily limit!</p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : <><Save className="w-4 h-4 mr-2" /> Save Limits</>}
            </Button>
          </CardFooter>
        </Card>

        {/* Gamification & Habits */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" /> Achievements
            </CardTitle>
            <CardDescription>Your gamified progress and stats</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted p-4 rounded-xl flex flex-col items-center justify-center text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-500 flex items-center justify-center dark:bg-amber-900/30">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xl font-bold">{userData?.streak || 0}</div>
                  <div className="text-xs text-muted-foreground">Day Streak</div>
                </div>
              </div>
              <div className="bg-muted p-4 rounded-xl flex flex-col items-center justify-center text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center dark:bg-blue-900/30">
                  <span className="text-xl font-bold">P</span>
                </div>
                <div>
                  <div className="text-xl font-bold">{userData?.points || 0}</div>
                  <div className="text-xs text-muted-foreground">Total Points</div>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-border">
              <h4 className="text-sm font-medium">Your Badges</h4>
              <div className="flex flex-wrap gap-2">
                {userData?.badges?.map((badge, i) => (
                  <div key={i} className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-semibold flex items-center gap-1.5">
                    <Trophy className="w-3 h-3" />
                    {badge}
                  </div>
                ))}
                {(!userData?.badges || userData.badges.length === 0) && (
                  <span className="text-sm text-muted-foreground">No badges yet. Keep focusing!</span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
