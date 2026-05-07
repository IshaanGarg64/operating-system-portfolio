## macOS-inspired Portfolio OS

A portfolio website that *is* a macOS desktop. Visitors land on a wallpaper with a menu bar, dock, and desktop icons — and "open" apps as windows to explore the portfolio.

### The experience

1. **Boot/login** — Brief Apple-style boot (logo + progress bar, ~1.5s), then a lock screen with avatar; click to "Log in" and the desktop fades in.
2. **Desktop** — Sonoma-style gradient wallpaper, top menu bar (Apple logo, app name, menus, clock/wifi/battery on the right), bottom dock with magnification on hover.
3. **Windows** — Draggable, resizable, focusable. Traffic-light buttons (close/minimize/maximize). Stack with z-index. Minimize animates into the dock.
4. **Spotlight** — Press `⌘K` (or click search icon) for a Spotlight search overlay that filters apps and projects.

### The "apps" (each is a window with portfolio content)

- **Finder** — Sidebar (Projects / Writing / Resume / Photos). Project list with file-style rows; double-click opens a project detail window.
- **About Me** — Styled like the "About This Mac" panel: avatar, name, role, location, stack chips, short bio, social links.
- **Projects.app** — Grid of project cards (cover image, title, tech tags). Clicking opens a detail window with screenshots, problem/solution, links to live + GitHub.
- **Terminal** — Real prompt accepting commands: `help`, `whoami`, `ls projects`, `cat about.txt`, `open <project>`, `contact`, `clear`, `theme dark/light`. Easter eggs (`sudo hire-me`).
- **Notes** — Blog/writing list with markdown-rendered entries.
- **Mail** — Contact form (name, email, message) styled like Mail compose. Submits to a server function; toast confirmation.
- **Safari** — Opens with a "bookmarks" page of links: GitHub, LinkedIn, X, Read.cv, etc.
- **Photos** — Gallery of design/screenshot work in a grid with lightbox.
- **System Settings** — Toggle light/dark mode, change wallpaper, change accent color, toggle reduce-motion.
- **Trash** — Joke window: "rejected ideas" / past tech I no longer use.

### Menu bar & dock details

- Menu bar: Apple ▸ (About, System Settings, Sleep, Restart=reload), App name (bold, switches with focused window), View, Window, Help. Right side: battery, wifi, search (⌘K), Control Center, live clock with date.
- Dock: Finder, About, Projects, Terminal, Notes, Mail, Safari, Photos, Settings, divider, Trash. Bouncing dot under open apps. Hover magnification.

### Mobile / small screens

Full window-management is awkward on phones. On `< md` breakpoints:
- Render a "Launchpad" grid of apps as the home screen.
- Tapping an app opens it full-screen with a top bar showing the app name and a back/close button.
- Dock collapses to a bottom tab strip with the 4 most important apps.

### Placeholder content included

- 6 sample projects (varied: SaaS, open-source CLI, mobile app, ML demo, design system, game) with covers, descriptions, tags, links.
- Bio: "Alex Carter — Full-stack engineer, San Francisco" + 6-line about.
- 3 sample notes/blog posts.
- Social links (placeholders).
- Resume PDF link (placeholder file).

### Visual design

- Sonoma-style wallpaper (CSS gradient, no external image).
- Vibrancy/glassmorphism on menu bar, dock, windows (`backdrop-blur`, semi-transparent surfaces).
- SF Pro-like system font stack; rounded 10–12px window corners with soft shadow.
- Light + dark themes; accent color from System Settings drives selection/active states.
- Subtle window open/close scale+fade, dock magnification, minimize "genie-lite" scale-down to dock target.

### Routes

Single route (`/`) hosts the desktop. Each open app also reflects in the URL hash (`#projects`, `#projects/acme`) so windows are deep-linkable and back/forward work. SEO meta on `/` covers name + role.

### Technical notes

- State: a Zustand store for windows (id, app, position, size, z, minimized, maximized), dock state, theme, wallpaper.
- Window manager: custom `<Window>` component with pointer-event drag + resize handles, focus-on-mousedown, z-index bump.
- Spotlight + ⌘K via a global keydown listener.
- Terminal: a controlled input with a command registry (pure functions returning JSX output lines).
- Contact form: TanStack `createServerFn` that logs the message (no email provider wired — easy to swap to Resend later).
- Persistence: theme, wallpaper, accent saved in `localStorage`.
- Reduced motion respected via `prefers-reduced-motion`.
- All icons: `lucide-react`. No external image deps.

### Out of scope (can add later)

- Real email sending (needs Resend/SMTP secret).
- Multi-user / auth.
- Real file uploads to "Finder".
- Persistent visitor analytics dashboard.
