import { useEffect, useRef, useState } from "react";
import { X, Minus, Maximize2 } from "lucide-react";
import { useOS, type WindowState } from "./store";
import { cn } from "@/lib/utils";

type Props = {
  win: WindowState;
  children: React.ReactNode;
  toolbar?: React.ReactNode;
};

export function OSWindow({ win, children, toolbar }: Props) {
  const focused = useOS((s) => s.focused === win.id);
  const focus = useOS((s) => s.focusWindow);
  const close = useOS((s) => s.closeWindow);
  const min = useOS((s) => s.minimizeWindow);
  const max = useOS((s) => s.toggleMaximize);
  const move = useOS((s) => s.moveWindow);
  const resize = useOS((s) => s.resizeWindow);
  const dragging = useRef<{ ox: number; oy: number } | null>(null);
  const resizing = useRef<{ sw: number; sh: number; sx: number; sy: number } | null>(null);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (dragging.current) {
        move(win.id, e.clientX - dragging.current.ox, Math.max(28, e.clientY - dragging.current.oy));
      } else if (resizing.current) {
        const r = resizing.current;
        const w = Math.max(360, r.sw + (e.clientX - r.sx));
        const h = Math.max(280, r.sh + (e.clientY - r.sy));
        resize(win.id, w, h);
      }
    };
    const onUp = () => {
      dragging.current = null;
      resizing.current = null;
      document.body.style.userSelect = "";
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [win.id, move, resize]);

  if (win.minimized) return null;

  return (
    <div
      className={cn(
        "absolute flex flex-col rounded-xl overflow-hidden os-glass os-shadow animate-os-window-in",
        focused ? "ring-0" : "opacity-95",
      )}
      style={{ left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }}
      onMouseDown={() => !focused && focus(win.id)}
    >
      <div
        className="os-titlebar h-9 flex items-center px-3 gap-2 select-none cursor-grab active:cursor-grabbing border-b"
        style={{ borderColor: "var(--os-border)" }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("[data-no-drag]")) return;
          dragging.current = { ox: e.clientX - win.x, oy: e.clientY - win.y };
          document.body.style.userSelect = "none";
          focus(win.id);
        }}
        onDoubleClick={() => max(win.id)}
      >
        <div
          className="flex items-center gap-2"
          data-no-drag
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <button
            aria-label="Close"
            onClick={() => close(win.id)}
            className="w-3 h-3 rounded-full grid place-items-center"
            style={{ background: "var(--os-traffic-close)" }}
          >
            {hover && <X className="w-2 h-2" style={{ color: "oklch(0.2 0.05 25)" }} strokeWidth={3} />}
          </button>
          <button
            aria-label="Minimize"
            onClick={() => min(win.id)}
            className="w-3 h-3 rounded-full grid place-items-center"
            style={{ background: "var(--os-traffic-min)" }}
          >
            {hover && <Minus className="w-2 h-2" style={{ color: "oklch(0.25 0.06 80)" }} strokeWidth={3} />}
          </button>
          <button
            aria-label="Maximize"
            onClick={() => max(win.id)}
            className="w-3 h-3 rounded-full grid place-items-center"
            style={{ background: "var(--os-traffic-max)" }}
          >
            {hover && <Maximize2 className="w-2 h-2" style={{ color: "oklch(0.2 0.06 145)" }} strokeWidth={3} />}
          </button>
        </div>
        <div className="flex-1 text-center text-xs font-medium text-foreground/80 truncate px-4">{win.title}</div>
        <div className="w-12" />
      </div>
      {toolbar && (
        <div className="os-chrome border-b px-3 py-1.5 text-xs" style={{ borderColor: "var(--os-border)" }}>
          {toolbar}
        </div>
      )}
      <div className="flex-1 overflow-auto os-scroll bg-[var(--os-window-solid)]/70">{children}</div>
      {!win.maximized && (
        <div
          className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize"
          onPointerDown={(e) => {
            resizing.current = { sw: win.w, sh: win.h, sx: e.clientX, sy: e.clientY };
            document.body.style.userSelect = "none";
            focus(win.id);
          }}
        />
      )}
    </div>
  );
}