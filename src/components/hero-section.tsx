import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-3xl border border-border/30",
        "bg-muted/40 p-8 md:p-12 flex flex-col items-center justify-center min-h-[560px]"
      )}
    >
      {/* Grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "140px 140px",
        }}
      />

      {/* Badge */}
      <div className="relative z-10 mb-8 inline-flex animate-fade-up items-center gap-2 rounded-full border border-border/50 bg-background px-4 py-1.5 text-xs text-muted-foreground">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
        </span>
        WIP — Coming soon
      </div>

      {/* Orbital sphere */}
      <div className="relative z-10 mb-10 h-48 w-48">
        {/* Glow core */}
        <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#534AB7,#1D9E75,#D4537E,#534AB7)] opacity-20 animate-spin [animation-duration:12s]" />

        {/* Orbit rings */}
        <div className="absolute inset-0 rounded-full border border-violet-400/20 animate-spin [animation-duration:8s]">
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-primary" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-violet-300" />
        </div>
        <div className="absolute inset-5 rounded-full border border-emerald-400/20 animate-spin [animation-duration:12s] [animation-direction:reverse]">
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-emerald-500" />
          <span className="absolute top-1/2 -right-1 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-emerald-300" />
        </div>
        <div className="absolute inset-10 rounded-full border border-pink-400/18 animate-spin [animation-duration:18s]">
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-pink-500" />
        </div>
        

        {/* Center */}
        <div className="absolute inset-[72px] rounded-full border border-border/50 bg-background flex items-center justify-center">
          <span className="text-xl font-medium tracking-tight">M</span>
        </div>
      </div>

      {/* Title */}
      <h1 className="relative z-10 mb-3 text-center text-4xl font-medium tracking-tight md:text-5xl">
        Mind<span className="text-primary">sphere</span>
      </h1>

      {/* Description */}
      <p className="relative z-10 mb-8 max-w-md text-center text-sm leading-relaxed text-muted-foreground">
        A local-first, multiplayer-ready Next.js starter. Deploy with SSR for
        SEO or export statically for Capacitor &amp; Tauri native apps.
      </p>

      {/* Actions */}
      <div className="relative z-10 flex gap-3">
        <button className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-85">
          Get started
        </button>
        <button className="rounded-full border border-border px-6 py-2.5 text-sm transition-colors hover:bg-muted">
          Learn more
        </button>
      </div>

      {/* Tech tags */}
      <div className="relative z-10 mt-8 flex flex-wrap justify-center gap-2">
        {["Next.js", "Triplit", "shadcn/ui", "Better Auth", "next-intl", "Capacitor", "Tauri"].map(
          (tag) => (
            <span
              key={tag}
              className="rounded-full border border-border/50 bg-background px-3 py-1 text-[11px] text-muted-foreground"
            >
              {tag}
            </span>
          )
        )}
      </div>
    </div>
  );
}