import { create } from "zustand";

export type AppId =
  | "finder"
  | "about"
  | "projects"
  | "terminal"
  | "notes"
  | "mail"
  | "safari"
  | "photos"
  | "settings"
  | "trash"
  | "project-detail";

export type WindowState = {
  id: string;
  app: AppId;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
  prev?: { x: number; y: number; w: number; h: number };
  payload?: Record<string, unknown>;
};

type State = {
  booted: boolean;
  loggedIn: boolean;
  windows: WindowState[];
  zTop: number;
  focused: string | null;
  spotlightOpen: boolean;
  theme: "light" | "dark";
  wallpaper: string;
  accent: string;
  reduceMotion: boolean;
  setBooted: (v: boolean) => void;
  setLoggedIn: (v: boolean) => void;
  openApp: (app: AppId, opts?: { title?: string; payload?: Record<string, unknown>; id?: string }) => void;
  closeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  toggleMaximize: (id: string) => void;
  moveWindow: (id: string, x: number, y: number) => void;
  resizeWindow: (id: string, w: number, h: number, x?: number, y?: number) => void;
  toggleSpotlight: (v?: boolean) => void;
  setTheme: (t: "light" | "dark") => void;
  setWallpaper: (id: string) => void;
  setAccent: (id: string) => void;
  setReduceMotion: (v: boolean) => void;
};

const defaultSizes: Record<AppId, { w: number; h: number }> = {
  finder: { w: 820, h: 540 },
  about: { w: 520, h: 560 },
  projects: { w: 880, h: 600 },
  terminal: { w: 680, h: 440 },
  notes: { w: 760, h: 520 },
  mail: { w: 620, h: 540 },
  safari: { w: 860, h: 600 },
  photos: { w: 820, h: 580 },
  settings: { w: 700, h: 520 },
  trash: { w: 520, h: 420 },
  "project-detail": { w: 760, h: 600 },
};

const defaultTitles: Record<AppId, string> = {
  finder: "Finder",
  about: "About This Mac",
  projects: "Projects",
  terminal: "Terminal — zsh",
  notes: "Notes",
  mail: "New Message",
  safari: "Safari",
  photos: "Photos",
  settings: "System Settings",
  trash: "Trash",
  "project-detail": "Project",
};

let idCounter = 0;
const nextId = (app: AppId) => `${app}-${++idCounter}`;

function loadPrefs() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("os-prefs");
    if (!raw) return null;
    return JSON.parse(raw) as Partial<Pick<State, "theme" | "wallpaper" | "accent" | "reduceMotion">>;
  } catch {
    return null;
  }
}

function savePrefs(s: State) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      "os-prefs",
      JSON.stringify({ theme: s.theme, wallpaper: s.wallpaper, accent: s.accent, reduceMotion: s.reduceMotion }),
    );
  } catch {}
}

const prefs = loadPrefs();

export const useOS = create<State>((set, get) => ({
  booted: false,
  loggedIn: false,
  windows: [],
  zTop: 10,
  focused: null,
  spotlightOpen: false,
  theme: prefs?.theme ?? "light",
  wallpaper: prefs?.wallpaper ?? "sonoma",
  accent: prefs?.accent ?? "blue",
  reduceMotion: prefs?.reduceMotion ?? false,
  setBooted: (v) => set({ booted: v }),
  setLoggedIn: (v) => set({ loggedIn: v }),
  openApp: (app, opts) => {
    const state = get();
    if (opts?.id) {
      const existing = state.windows.find((w) => w.id === opts.id);
      if (existing) return get().focusWindow(existing.id);
    } else {
      // singleton apps (no payload) — focus existing
      if (!opts?.payload) {
        const existing = state.windows.find((w) => w.app === app);
        if (existing) {
          if (existing.minimized) {
            set((s) => ({
              windows: s.windows.map((w) => (w.id === existing.id ? { ...w, minimized: false } : w)),
            }));
          }
          return get().focusWindow(existing.id);
        }
      }
    }
    const size = defaultSizes[app];
    const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
    const vh = typeof window !== "undefined" ? window.innerHeight : 800;
    const x = Math.max(20, Math.round((vw - size.w) / 2 + (Math.random() * 40 - 20)));
    const y = Math.max(40, Math.round((vh - size.h) / 2 - 40 + (Math.random() * 40 - 20)));
    const id = opts?.id ?? nextId(app);
    const z = state.zTop + 1;
    const win: WindowState = {
      id,
      app,
      title: opts?.title ?? defaultTitles[app],
      x,
      y,
      w: size.w,
      h: size.h,
      z,
      minimized: false,
      maximized: false,
      payload: opts?.payload,
    };
    set({ windows: [...state.windows, win], zTop: z, focused: id });
  },
  closeWindow: (id) =>
    set((s) => ({
      windows: s.windows.filter((w) => w.id !== id),
      focused: s.focused === id ? null : s.focused,
    })),
  focusWindow: (id) =>
    set((s) => {
      const z = s.zTop + 1;
      return {
        zTop: z,
        focused: id,
        windows: s.windows.map((w) => (w.id === id ? { ...w, z, minimized: false } : w)),
      };
    }),
  minimizeWindow: (id) =>
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, minimized: true } : w)),
      focused: s.focused === id ? null : s.focused,
    })),
  toggleMaximize: (id) =>
    set((s) => ({
      windows: s.windows.map((w) => {
        if (w.id !== id) return w;
        if (w.maximized && w.prev) {
          return { ...w, maximized: false, ...w.prev, prev: undefined };
        }
        return {
          ...w,
          maximized: true,
          prev: { x: w.x, y: w.y, w: w.w, h: w.h },
          x: 0,
          y: 28,
          w: typeof window !== "undefined" ? window.innerWidth : 1280,
          h: (typeof window !== "undefined" ? window.innerHeight : 800) - 28 - 80,
        };
      }),
    })),
  moveWindow: (id, x, y) =>
    set((s) => ({ windows: s.windows.map((w) => (w.id === id ? { ...w, x, y } : w)) })),
  resizeWindow: (id, w, h, x, y) =>
    set((s) => ({
      windows: s.windows.map((win) =>
        win.id === id ? { ...win, w, h, x: x ?? win.x, y: y ?? win.y } : win,
      ),
    })),
  toggleSpotlight: (v) => set((s) => ({ spotlightOpen: v ?? !s.spotlightOpen })),
  setTheme: (t) => {
    set({ theme: t });
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", t === "dark");
    }
    savePrefs(get());
  },
  setWallpaper: (id) => {
    set({ wallpaper: id });
    savePrefs(get());
  },
  setAccent: (id) => {
    set({ accent: id });
    savePrefs(get());
  },
  setReduceMotion: (v) => {
    set({ reduceMotion: v });
    savePrefs(get());
  },
}));