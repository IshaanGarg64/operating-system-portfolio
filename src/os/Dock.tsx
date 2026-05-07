import { useRef } from "react";
import {
  Folder,
  User,
  LayoutGrid,
  TerminalSquare,
  StickyNote,
  Mail,
  Compass,
  Image as ImageIcon,
  Settings,
  Trash2,
} from "lucide-react";
import { useOS, type AppId } from "./store";
import { cn } from "@/lib/utils";

const items: { app: AppId; label: string; icon: React.ComponentType<{ className?: string }>; color: string }[] = [
  { app: "finder", label: "Finder", icon: Folder, color: "linear-gradient(180deg, oklch(0.85 0.13 235), oklch(0.55 0.2 250))" },
  { app: "about", label: "About", icon: User, color: "linear-gradient(180deg, oklch(0.85 0.05 250), oklch(0.5 0.05 250))" },
  { app: "projects", label: "Projects", icon: LayoutGrid, color: "linear-gradient(180deg, oklch(0.8 0.18 145), oklch(0.45 0.2 165))" },
  { app: "terminal", label: "Terminal", icon: TerminalSquare, color: "linear-gradient(180deg, oklch(0.4 0.02 250), oklch(0.18 0.01 250))" },
  { app: "notes", label: "Notes", icon: StickyNote, color: "linear-gradient(180deg, oklch(0.95 0.13 95), oklch(0.78 0.16 75))" },
  { app: "mail", label: "Mail", icon: Mail, color: "linear-gradient(180deg, oklch(0.78 0.15 220), oklch(0.5 0.2 245))" },
  { app: "safari", label: "Safari", icon: Compass, color: "linear-gradient(180deg, oklch(0.85 0.05 220), oklch(0.55 0.18 235))" },
  { app: "photos", label: "Photos", icon: ImageIcon, color: "linear-gradient(180deg, oklch(0.85 0.18 30), oklch(0.55 0.22 350))" },
  { app: "settings", label: "Settings", icon: Settings, color: "linear-gradient(180deg, oklch(0.7 0.02 250), oklch(0.4 0.02 250))" },
];

export function Dock() {
  const openApp = useOS((s) => s.openApp);
  const wins = useOS((s) => s.windows);
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useRef<number | null>(null);

  const setMouse = (x: number | null) => {
    mouseX.current = x;
    if (!ref.current) return;
    Array.from(ref.current.querySelectorAll<HTMLElement>("[data-dock-item]")).forEach((el) => {
      const rect = el.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const dist = x === null ? 9999 : Math.abs(center - x);
      const scale = x === null ? 1 : Math.max(1, 1.5 - dist / 120);
      el.style.transform = `scale(${scale})`;
    });
  };

  return (
    <div className="fixed bottom-2 inset-x-0 flex justify-center pointer-events-none z-[10000]">
      <div
        ref={ref}
        className="os-glass os-shadow rounded-2xl px-2 py-1.5 flex items-end gap-1 pointer-events-auto"
        style={{ borderColor: "var(--os-border)" }}
        onMouseMove={(e) => setMouse(e.clientX)}
        onMouseLeave={() => setMouse(null)}
      >
        {items.map((it) => {
          const open = wins.some((w) => w.app === it.app);
          const Icon = it.icon;
          return (
            <button
              key={it.app}
              data-dock-item
              title={it.label}
              onClick={() => openApp(it.app)}
              className={cn(
                "relative w-12 h-12 rounded-xl grid place-items-center transition-transform duration-100 origin-bottom",
                "shadow-md",
              )}
              style={{ background: it.color, transformOrigin: "bottom" }}
            >
              <Icon className="w-6 h-6 text-white drop-shadow" />
              {open && (
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-foreground/70" />
              )}
            </button>
          );
        })}
        <div className="w-px h-10 mx-1 bg-foreground/15" />
        <button
          data-dock-item
          title="Trash"
          onClick={() => openApp("trash")}
          className="relative w-12 h-12 rounded-xl grid place-items-center transition-transform duration-100 shadow-md"
          style={{ background: "linear-gradient(180deg, oklch(0.85 0.02 250), oklch(0.55 0.02 250))", transformOrigin: "bottom" }}
        >
          <Trash2 className="w-6 h-6 text-white drop-shadow" />
        </button>
      </div>
    </div>
  );
}