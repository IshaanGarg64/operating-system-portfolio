import { Apple } from "lucide-react";
import { profile } from "../data";

export function AboutApp() {
  return (
    <div className="p-8 flex flex-col items-center text-center">
      <Apple className="w-16 h-16 mb-4 text-foreground/80" />
      <div className="text-2xl font-semibold">{profile.name}</div>
      <div className="text-sm text-foreground/60">{profile.role} · {profile.location}</div>
      <div
        className="mt-5 w-20 h-20 rounded-full grid place-items-center text-2xl font-semibold text-white shadow-lg"
        style={{ background: "linear-gradient(135deg, oklch(0.7 0.18 250), oklch(0.55 0.22 290))" }}
      >
        {profile.avatarInitials}
      </div>
      <p className="mt-5 text-sm text-foreground/80 max-w-sm leading-relaxed">{profile.bio}</p>
      <div className="mt-5 flex flex-wrap gap-1.5 justify-center">
        {profile.stack.map((s) => (
          <span key={s} className="px-2 py-0.5 text-xs rounded-full bg-foreground/10">{s}</span>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-foreground/70">
        {profile.socials.map((s) => (
          <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="hover:text-foreground hover:underline">
            {s.label} ↗
          </a>
        ))}
      </div>
      <div className="mt-6 text-[11px] text-foreground/50">macOS Portfolio · v14.5</div>
    </div>
  );
}