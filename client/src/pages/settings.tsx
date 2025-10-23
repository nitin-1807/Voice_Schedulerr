import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { Moon, Sun, Bell, Mic, Download, Trash2, Info } from "lucide-react";

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="pb-24 px-4 max-w-2xl mx-auto">
      <div className="pt-6 pb-4">
        <h1 className="text-2xl font-semibold text-foreground mb-2">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Customize your MYPA experience
        </p>
      </div>

      <div className="space-y-6">
        <section>
          <h2 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
            Appearance
          </h2>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {theme === "dark" ? (
                  <Moon className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <Sun className="w-5 h-5 text-muted-foreground" />
                )}
                <div>
                  <p className="text-base font-medium text-foreground">Dark Mode</p>
                  <p className="text-sm text-muted-foreground">
                    Use dark theme for better visibility
                  </p>
                </div>
              </div>
              <Switch
                checked={theme === "dark"}
                onCheckedChange={toggleTheme}
                data-testid="switch-dark-mode"
                aria-label="Toggle dark mode"
              />
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
            Notifications
          </h2>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-base font-medium text-foreground">
                    Push Notifications
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Get notified about tasks and events
                  </p>
                </div>
              </div>
              <Switch
                defaultChecked={true}
                data-testid="switch-notifications"
                aria-label="Toggle push notifications"
              />
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
            Voice
          </h2>
          <Card className="p-4">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
              <div className="flex items-center gap-3">
                <Mic className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-base font-medium text-foreground">
                    Voice Feedback
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Hear confirmations after voice commands
                  </p>
                </div>
              </div>
              <Switch
                defaultChecked={true}
                data-testid="switch-voice-feedback"
                aria-label="Toggle voice feedback"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Mic className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-base font-medium text-foreground">
                    Continuous Listening
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Keep microphone active after commands
                  </p>
                </div>
              </div>
              <Switch
                defaultChecked={false}
                data-testid="switch-continuous-listening"
                aria-label="Toggle continuous listening"
              />
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
            Data
          </h2>
          <div className="space-y-2">
            <Card className="p-4 hover-elevate active-elevate-2 cursor-pointer">
              <div className="flex items-center gap-3">
                <Download className="w-5 h-5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-base font-medium text-foreground">Export Data</p>
                  <p className="text-sm text-muted-foreground">
                    Download all your tasks and events
                  </p>
                </div>
              </div>
            </Card>
            <Card className="p-4 hover-elevate active-elevate-2 cursor-pointer">
              <div className="flex items-center gap-3">
                <Trash2 className="w-5 h-5 text-destructive" />
                <div className="flex-1">
                  <p className="text-base font-medium text-destructive">Clear All Data</p>
                  <p className="text-sm text-muted-foreground">
                    Remove all tasks, events, and settings
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
            About
          </h2>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <Info className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-base font-medium text-foreground">MYPA</p>
                <p className="text-sm text-muted-foreground">
                  Version 1.0.0 • Your Personal Assistant
                </p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
