import { Home, Calendar, Mic, Settings } from "lucide-react";
import { Link, useLocation } from "wouter";

const navItems = [
  { path: "/", icon: Home, label: "Tasks" },
  { path: "/calendar", icon: Calendar, label: "Calendar" },
  { path: "/voice", icon: Mic, label: "Voice" },
  { path: "/settings", icon: Settings, label: "Settings" },
];

export function BottomNav() {
  const [location] = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border safe-area-bottom">
      <div className="flex items-center justify-around px-2 py-1 max-w-2xl mx-auto">
        {navItems.map((item) => {
          const isActive = location === item.path;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.path}
              href={item.path}
              data-testid={`nav-${item.label.toLowerCase()}`}
            >
              <button
                className={`flex flex-col items-center justify-center min-h-[3rem] min-w-[4rem] px-3 py-1.5 rounded-lg transition-all duration-200 hover-elevate active-elevate-2 ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon
                  className={`transition-transform duration-200 ${
                    isActive ? "scale-110" : "scale-100"
                  }`}
                  size={24}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span className="text-xs font-medium mt-0.5">{item.label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
