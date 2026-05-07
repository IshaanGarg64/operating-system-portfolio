import { useEffect, useState } from "react";
import { Apple, Search, Wifi, BatteryFull, Bluetooth } from "lucide-react";
import { useOS } from "./store";
import { profile } from "./data";

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30 * 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

const fmtTime = (d: Date) =>
  d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const fmtDay = (d: Date) =>
  d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });

export function MenuBar() {
  const focused = useOS((s) => s.focused);
  const win = useOS((s) => s.windows.find((w) => w.id === s.focused));
  const openApp = useOS((s) => s.openApp);
  const toggleSpotlight = useOS((s) => s.toggleSpotlight);
  const setTheme = useOS((s) => s.setTheme);
  const theme = useOS((s) => s.theme);
  const now = useClock();
  const [appleOpen, setAppleOpen] = useState(false);

  const activeName = win ? win.title.split(" — ")[0] : "Finder";

  return (
    <div
      className="os-chrome fixed top-0 inset-x-0 h-7 px-3 flex items-center text-xs text-foreground/90 border-b z-[10000]"
      style={{ borderColor: "var(--os-border)" }}
    >
      <div className="relative">
        <button
          className="flex items-center px-2 h-6 rounded-md hover:bg-foreground/10"
          onClick={() => setAppleOpen((v) => !v)}
          onBlur={() => setTimeout(() => setAppleOpen(false), 120)}
        >
          <Apple className="w-3.5 h-3.5" />
        </button>
        {appleOpen && (
          <div
            className="absolute left-0 top-7 w-56 os-glass os-shadow rounded-md py-1 text-[13px]"
            style={{ borderColor: "var(--os-border)" }}
          >
            <MenuItem onClick={() => openApp("about")}>About This Mac</MenuItem>
            <Divider />
            <MenuItem onClick={() => openApp("settings")}>System Settings…</MenuItem>
            <MenuItem onClick={() => openApp("projects")}>Recent Items</MenuItem>
            <Divider />
            <MenuItem onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? "Switch to Light" : "Switch to Dark"}
            </MenuItem>
            <MenuItem onClick={() => location.reload()}>Restart…</MenuItem>
          </div>
        )}
      </div>
      <div className="ml-1 px-2 h-6 flex items-center font-semibold">{activeName}</div>
      <div className="px-2 h-6 flex items-center text-foreground/70 hover:bg-foreground/10 rounded-md cursor-default">File</div>
      <div className="px-2 h-6 flex items-center text-foreground/70 hover:bg-foreground/10 rounded-md cursor-default">Edit</div>
      <div className="px-2 h-6 flex items-center text-foreground/70 hover:bg-foreground/10 rounded-md cursor-default">View</div>
      <div className="px-2 h-6 flex items-center text-foreground/70 hover:bg-foreground/10 rounded-md cursor-default">Window</div>
      <div className="px-2 h-6 flex items-center text-foreground/70 hover:bg-foreground/10 rounded-md cursor-default">Help</div>

      <div className="ml-auto flex items-center gap-1 text-foreground/80">
        <span className="hidden sm:inline px-1.5">{profile.name}</span>
        <Bluetooth className="w-3.5 h-3.5 mx-1.5 hidden sm:block" />
        <Wifi className="w-3.5 h-3.5 mx-1.5" />
        <BatteryFull className="w-4 h-4 mx-1.5" />
        <button
          className="px-1.5 hover:bg-foreground/10 rounded"
          onClick={() => toggleSpotlight(true)}
          aria-label="Spotlight"
        >
          <Search className="w-3.5 h-3.5" />
        </button>
        <span className="px-2 hidden md:inline">{fmtDay(now)}</span>
        <span className="px-1 font-medium">{fmtTime(now)}</span>
      </div>
      <span className="sr-only">Focused: {focused}</span>
    </div>
  );
}

function MenuItem({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button
      className="w-full text-left px-3 py-1 hover:bg-[var(--os-accent)] hover:text-[var(--os-accent-foreground)] rounded-sm"
      onMouseDown={(e) => {
        e.preventDefault();
        onClick?.();
      }}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <div className="my-1 mx-2 h-px bg-foreground/10" />;
}