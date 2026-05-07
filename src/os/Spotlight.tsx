import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useOS, type AppId } from "./store";
import { projects } from "./data";

const apps: { app: AppId; label: string }[] = [
  { app: "finder", label: "Finder" },
  { app: "about", label: "About Me" },
  { app: "projects", label: "Projects" },
  { app: "terminal", label: "Terminal" },
  { app: "notes", label: "Notes" },
  { app: "mail", label: "Contact (Mail)" },
  { app: "safari", label: "Safari" },
  { app: "photos", label: "Photos" },
  { app: "settings", label: "System Settings" },
];

export function Spotlight() {
  const open = useOS((s) => s.spotlightOpen);
  const toggle = useOS((s) => s.toggleSpotlight);
  const openApp = useOS((s) => s.openApp);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);

  useEffect(() => {
    if (!open) setQ("");
    setSel(0);
  }, [open]);

  const results = useMemo(() => {
    const items: { type: "app" | "project"; label: string; sub?: string; action: () => void }[] = [];
    const ql = q.trim().toLowerCase();
    apps
      .filter((a) => !ql || a.label.toLowerCase().includes(ql))
      .forEach((a) => items.push({ type: "app", label: a.label, sub: "Application", action: () => openApp(a.app) }));
    projects
      .filter((p) => !ql || p.name.toLowerCase().includes(ql) || p.tagline.toLowerCase().includes(ql))
      .forEach((p) =>
        items.push({
          type: "project",
          label: p.name,
          sub: p.tagline,
          action: () => openApp("project-detail", { id: `project-${p.id}`, title: p.name, payload: { id: p.id } }),
        }),
      );
    return items.slice(0, 8);
  }, [q, openApp]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[20000] flex items-start justify-center pt-[18vh] bg-black/10 backdrop-blur-[2px]"
      onClick={() => toggle(false)}
    >
      <div
        className="w-[560px] max-w-[92vw] os-glass os-shadow rounded-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-4 h-14 gap-3 border-b" style={{ borderColor: "var(--os-border)" }}>
          <Search className="w-5 h-5 text-foreground/60" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Spotlight Search"
            className="flex-1 bg-transparent outline-none text-lg"
            onKeyDown={(e) => {
              if (e.key === "Escape") toggle(false);
              if (e.key === "ArrowDown") setSel((s) => Math.min(results.length - 1, s + 1));
              if (e.key === "ArrowUp") setSel((s) => Math.max(0, s - 1));
              if (e.key === "Enter" && results[sel]) {
                results[sel].action();
                toggle(false);
              }
            }}
          />
        </div>
        <ul className="max-h-80 overflow-auto os-scroll">
          {results.map((r, i) => (
            <li
              key={i}
              onMouseEnter={() => setSel(i)}
              onClick={() => {
                r.action();
                toggle(false);
              }}
              className={
                "px-4 py-2 flex items-center gap-3 cursor-pointer " +
                (i === sel ? "bg-[var(--os-accent)] text-[var(--os-accent-foreground)]" : "")
              }
            >
              <div className="w-7 h-7 rounded-md bg-foreground/10 grid place-items-center text-xs font-medium">
                {r.type === "app" ? "A" : "P"}
              </div>
              <div className="flex-1 min-w-0">
                <div className="truncate font-medium">{r.label}</div>
                {r.sub && <div className="truncate text-xs opacity-70">{r.sub}</div>}
              </div>
            </li>
          ))}
          {results.length === 0 && <li className="px-4 py-6 text-sm text-foreground/60 text-center">No results</li>}
        </ul>
      </div>
    </div>
  );
}