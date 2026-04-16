"use client";

import { cn } from "@/lib/utils";

const LOGOS_ROW_1 = [
  {
    name: "Google",
    svg: (
      <svg width="18" height="18" viewBox="0 0 48 48">
        <path fill="#4285F4" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 7.9 2.9l5.7-5.7C34.2 6.5 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.4-.4-3.5z" />
        <path fill="#34A853" d="M6.3 14.7l6.6 4.8C14.6 15.5 19 12 24 12c3.1 0 5.8 1.1 7.9 2.9l5.7-5.7C34.2 6.5 29.4 4 24 4 16.3 4 9.6 8.4 6.3 14.7z" />
        <path fill="#FBBC05" d="M24 44c5.2 0 9.9-1.9 13.4-5l-6.2-5.2C29.4 35.5 26.8 36 24 36c-5.3 0-9.6-3-11.3-7.4l-6.5 5C9.8 39.8 16.4 44 24 44z" />
        <path fill="#EA4335" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.2 5.8l6.2 5.2C40.5 36.6 44 31 44 24c0-1.2-.1-2.4-.4-3.5z" />
      </svg>
    ),
  },
  {
    name: "Spotify",
    svg: (
      <svg width="18" height="18" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="24" fill="#1ED760" />
        <path fill="#000" d="M33.5 33.2c-.4.6-1.1.8-1.7.4-4.7-2.9-10.7-3.5-17.7-1.9-.7.2-1.3-.3-1.5-.9-.2-.7.3-1.3.9-1.5 7.7-1.7 14.3-1 19.6 2.2.6.4.8 1.1.4 1.7zm2.2-5.1c-.5.7-1.4.9-2.1.5-5.4-3.3-13.6-4.3-20-2.3-.8.2-1.6-.2-1.8-1-.2-.8.2-1.6 1-1.8 7.3-2.2 16.3-1.1 22.4 2.6.7.5.9 1.5.5 2zm.2-5.3c-6.5-3.8-17.1-4.2-23.3-2.3-.9.3-1.9-.2-2.2-1.1-.3-.9.2-1.9 1.1-2.2 7.1-2.1 18.8-1.7 26.2 2.7.9.5 1.2 1.6.7 2.5-.5.8-1.6 1.1-2.5.4z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    svg: (
      <svg width="18" height="18" viewBox="0 0 48 48" className="fill-foreground">
        <path d="M24 2C11.9 2 2 11.9 2 24c0 9.7 6.3 17.9 15 20.8 1.1.2 1.5-.5 1.5-1.1v-4c-6.1 1.3-7.4-2.9-7.4-2.9-1-2.5-2.4-3.2-2.4-3.2-2-.1.1-1.9.1-1.9 2.2.2 3.3 2.2 3.3 2.2 1.9 3.3 5.1 2.3 6.3 1.8.2-1.4.8-2.3 1.4-2.8-4.9-.5-10-2.4-10-10.8 0-2.4.9-4.4 2.2-5.9-.2-.6-.9-2.8.2-5.8 0 0 1.9-.6 6.1 2.3 1.7-.5 3.6-.7 5.5-.7 1.9 0 3.8.2 5.5.7 4.2-2.9 6.1-2.3 6.1-2.3 1.1 3 .4 5.2.2 5.8 1.4 1.5 2.2 3.5 2.2 5.9 0 8.4-5.1 10.2-10 10.8.8.7 1.5 2.1 1.5 4.2v6.2c0 .6.4 1.3 1.5 1.1C39.7 41.9 46 33.7 46 24 46 11.9 36.1 2 24 2z" />
      </svg>
    ),
  },
  {
    name: "Vercel",
    svg: (
      <svg width="16" height="14" viewBox="0 0 512 512" className="fill-foreground">
        <path d="M256 48L480 464H32L256 48z" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    svg: (
      <svg width="18" height="18" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="22" fill="#000" />
        <path fill="#fff" d="M18.6 17.5v14.5l-8-14.5h-2.2v13h1.8v-9.6l5 9.6h.6l5-9.5v9.5h1.8v-13zm3.4 0v13h10v-1.6H24v-4.3h7v-1.6h-7v-4h8v-1.5zm19.2 0l-6 8.5 6 4.5h-2.3l-5-3.8v3.8h-1.9v-13h1.9v8.4l4.9-8.4z" />
      </svg>
    ),
  },
  {
    name: "Tailwind",
    svg: (
      <svg width="20" height="12" viewBox="0 0 248 31">
        <path fill="#06B6D4" d="M25.5.1C17 .1 11.5 4.4 9 12.9c3.6-4.8 7.8-6.6 12.6-5.4 2.7.7 4.7 2.7 6.8 4.9 3.5 3.6 7.6 7.7 16.4 7.7 8.4 0 14-4.3 16.4-12.8-3.6 4.8-7.7 6.6-12.6 5.4-2.7-.7-4.7-2.7-6.8-4.9C38.3 4.2 34.3.1 25.5.1zM9 19.6C.5 19.6-5 23.9-7.5 32.4c3.6-4.8 7.8-6.6 12.6-5.4 2.7.7 4.7 2.7 6.8 4.9 3.5 3.6 7.6 7.7 16.4 7.7 8.4 0 14-4.3 16.4-12.8-3.6 4.8-7.7 6.6-12.6 5.4-2.7-.7-4.7-2.7-6.8-4.9C21.8 23.7 17.8 19.6 9 19.6z" />
      </svg>
    ),
  },
  {
    name: "Figma",
    svg: (
      <svg width="13" height="19" viewBox="0 0 38 57">
        <path fill="#F24E1E" d="M19 28.5A9.5 9.5 0 0 1 9.5 19H19v9.5z" />
        <path fill="#FF7262" d="M9.5 38A9.5 9.5 0 0 0 19 47.5v-19H9.5A9.5 9.5 0 0 0 0 38a9.5 9.5 0 0 0 9.5 9.5z" />
        <path fill="#A259FF" d="M0 19A9.5 9.5 0 0 0 9.5 28.5H19V9.5H9.5A9.5 9.5 0 0 0 0 19z" />
        <path fill="#0ACF83" d="M9.5 0A9.5 9.5 0 0 0 0 9.5 9.5 9.5 0 0 0 9.5 19H19V0H9.5z" />
        <path fill="#1ABCFE" d="M19 9.5A9.5 9.5 0 1 0 28.5 19 9.5 9.5 0 0 0 19 9.5z" />
      </svg>
    ),
  },
  {
    name: "Stripe",
    svg: (
      <svg width="38" height="16" viewBox="0 0 60 25">
        <path fill="#635BFF" d="M59.6 12.8c0-4.2-2-7.5-5.9-7.5-3.9 0-6.3 3.3-6.3 7.4 0 4.9 2.8 7.4 6.8 7.4 2 0 3.5-.4 4.6-1.1v-3.3c-1.1.6-2.3.9-3.9.9-1.5 0-2.9-.5-3.1-2.4H59.6c0-.2 0-1 0-1.4zm-7.9-1.5c0-1.8 1.1-2.5 2.1-2.5 1 0 2 .7 2 2.5h-4.1zM40.8 5.3c-1.5 0-2.5.7-3 1.2l-.2-1H34v19.4l3.9-.8V19c.5.4 1.3.9 2.6.9 2.6 0 5-2.1 5-6.8-.1-4.3-2.5-6.8-4.7-6.8zm-.8 10.4c-.9 0-1.4-.3-1.7-.7V9.9c.4-.4.9-.7 1.7-.7 1.3 0 2.2 1.5 2.2 3.2 0 1.8-.9 3.3-2.2 3.3zM28.8.6l-4 .8v3.3l4-.8V.6zM24.8 5.6h4v13.9h-4V5.6zM20.2 6.7l-.2-1.1H16.4v13.9h3.9v-9.4c.9-1.2 2.5-1 3-.8V5.6c-.6-.2-2.7-.5-3.1 1.1zM12.2 2.6l-3.8.8-.1 12.1c0 2.2 1.7 3.8 3.9 3.8 1.2 0 2.1-.2 2.6-.5V15.6c-.5.2-2.8.9-2.8-1.3V9.1h2.8V5.6h-2.8l.2-3zM3.9 8.9C3.9 8.3 4.4 8 5.2 8c1.2 0 2.6.4 3.8 1V5.5C7.8 5 6.5 4.8 5.2 4.8 2.1 4.8 0 6.4 0 9.1c0 4.3 5.9 3.6 5.9 5.4 0 .7-.6 1-1.5 1-1.3 0-3-.5-4.3-1.3v3.5c1.5.6 2.9.9 4.3.9 3.3 0 5.5-1.6 5.5-4.4C9.8 10 3.9 10.8 3.9 8.9z" />
      </svg>
    ),
  },
];

const LOGOS_ROW_2 = [
  {
    name: "Discord",
    svg: (
      <svg width="20" height="15" viewBox="0 0 71 55">
        <path fill="#5865F2" d="M60.1 4.9A58.5 58.5 0 0 0 45.6.4a.2.2 0 0 0-.2.1 40.7 40.7 0 0 0-1.8 3.7 54 54 0 0 0-16.2 0A37.5 37.5 0 0 0 25.6.5a.2.2 0 0 0-.2-.1A58.3 58.3 0 0 0 11 4.9a.2.2 0 0 0-.1.1C1.6 18.8-1 32.3.3 45.6a.2.2 0 0 0 .1.2 58.8 58.8 0 0 0 17.7 8.9.2.2 0 0 0 .2-.1 42 42 0 0 0 3.6-5.9.2.2 0 0 0-.1-.3 38.7 38.7 0 0 1-5.5-2.6.2.2 0 0 1 0-.4c.4-.3.7-.6 1.1-.9a.2.2 0 0 1 .2 0c11.5 5.3 24 5.3 35.4 0a.2.2 0 0 1 .2 0l1.1.9a.2.2 0 0 1 0 .4 36.1 36.1 0 0 1-5.5 2.6.2.2 0 0 0-.1.3c1 2 2.3 3.9 3.6 5.9a.2.2 0 0 0 .2.1 58.6 58.6 0 0 0 17.8-8.9.2.2 0 0 0 .1-.2c1.5-15.5-2.5-28.9-10.6-40.8a.2.2 0 0 0-.1-.1zM23.7 37.7c-3.5 0-6.4-3.2-6.4-7.1s2.8-7.1 6.4-7.1c3.6 0 6.4 3.2 6.4 7.1-.1 3.9-2.9 7.1-6.4 7.1zm23.6 0c-3.5 0-6.4-3.2-6.4-7.1s2.8-7.1 6.4-7.1c3.6 0 6.5 3.2 6.5 7.1 0 3.9-2.9 7.1-6.5 7.1z" />
      </svg>
    ),
  },
  {
    name: "React",
    svg: (
      <svg width="20" height="18" viewBox="0 0 100 88">
        <circle cx="50" cy="44" r="9" fill="#61DAFB" />
        <ellipse cx="50" cy="44" rx="48" ry="18" fill="none" stroke="#61DAFB" strokeWidth="4" />
        <ellipse cx="50" cy="44" rx="48" ry="18" fill="none" stroke="#61DAFB" strokeWidth="4" transform="rotate(60 50 44)" />
        <ellipse cx="50" cy="44" rx="48" ry="18" fill="none" stroke="#61DAFB" strokeWidth="4" transform="rotate(120 50 44)" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    svg: (
      <svg width="18" height="18" viewBox="0 0 48 48">
        <rect width="48" height="48" rx="4" fill="#3178C6" />
        <path fill="#fff" d="M11 21.5h8v2.9h-4.8v12.7H11V21.5zM27.7 20.9c1.5 0 2.8.3 3.9.9 1.1.6 1.9 1.5 2.4 2.6l-2.7 1.6c-.3-.7-.8-1.2-1.3-1.5-.5-.3-1.2-.4-1.9-.4-.8 0-1.4.2-1.8.5s-.6.8-.6 1.3c0 .8.8 1.4 2.4 1.8l1 .3c1.8.5 3.1 1.1 3.9 2s1.2 1.9 1.2 3.2c0 1.6-.6 2.9-1.7 3.8-1.1.9-2.7 1.4-4.7 1.4-1.6 0-3-.3-4.1-1-1.1-.7-1.9-1.7-2.4-3l2.8-1.6c.3.8.8 1.5 1.5 1.9.6.4 1.4.7 2.3.7.9 0 1.6-.2 2.1-.5.5-.4.7-.9.7-1.5 0-.9-.9-1.6-2.7-2.1l-1-.3c-1.6-.4-2.8-1-3.6-1.8-.8-.8-1.2-1.9-1.2-3.1 0-1.5.5-2.7 1.6-3.6 1.1-.9 2.5-1.4 4.2-1.4z" />
      </svg>
    ),
  },
  {
    name: "Supabase",
    svg: (
      <svg width="16" height="18" viewBox="0 0 109 113">
        <defs>
          <linearGradient id="sb" x1="53.9" y1="54.2" x2="94.2" y2="71.8" gradientUnits="userSpaceOnUse">
            <stop stopColor="#249361" />
            <stop offset="1" stopColor="#3ECF8E" />
          </linearGradient>
        </defs>
        <path d="M63.7 110.3c-2.6 3.3-7.8 1.5-7.9-2.6L54.2 64H100c3.9 0 6 4.5 3.6 7.5L63.7 110.3z" fill="url(#sb)" />
        <path d="M45.3 2.7C47.9-.6 53.1 1.2 53.2 5.3L54.8 49H9.8C5.9 49 3.8 44.5 6.2 41.5L45.3 2.7z" fill="#3ECF8E" />
      </svg>
    ),
  },
  {
    name: "Prisma",
    svg: (
      <svg width="14" height="18" viewBox="0 0 30 37" className="fill-none stroke-foreground" strokeWidth="2">
        <path d="M1.4 26.5L14.7 1.5c.3-.5 1-.5 1.2.1l12.3 33.5c.2.5-.2 1-.7.9L1.9 27.4c-.4-.1-.6-.6-.5-.9z" />
        <path d="M15.7 2.5L27.5 35l-13.3-8.8L15.7 2.5z" className="fill-foreground opacity-40" />
      </svg>
    ),
  },
  {
    name: "Capacitor",
    svg: (
      <svg width="18" height="18" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="22" fill="#119EFF" />
        <path fill="#fff" d="M14 32l10-16 10 16H14z" />
      </svg>
    ),
  },
  {
    name: "shadcn/ui",
    svg: (
      <svg width="16" height="16" viewBox="0 0 256 256" className="fill-none stroke-foreground" strokeWidth="24" strokeLinecap="round">
        <path d="M208 128l-80 80M192 40L40 192" />
      </svg>
    ),
  },
  {
    name: "Tauri",
    svg: (
      <svg width="18" height="18" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="10" fill="none" stroke="#FFC131" strokeWidth="4" />
        <circle cx="24" cy="24" r="4" fill="#FFC131" />
        <circle cx="38" cy="14" r="5" fill="#24C8DB" />
        <circle cx="10" cy="34" r="5" fill="#24C8DB" />
      </svg>
    ),
  },
];

type LogoItem = { name: string; svg: React.ReactNode };

function LogoPill({ name, svg }: LogoItem) {
  return (
    <div className="flex items-center gap-2.5 px-4 py-2 mx-1.5 rounded-full border border-border/40 bg-background transition-all duration-200 hover:border-border/80 hover:scale-105 cursor-default whitespace-nowrap select-none">
      <span className="flex-shrink-0 flex items-center">{svg}</span>
      <span className="text-[13px] font-medium text-muted-foreground">{name}</span>
    </div>
  );
}

function MarqueeRow({
  logos,
  reverse = false,
  duration = "28s",
}: {
  logos: LogoItem[];
  reverse?: boolean;
  duration?: string;
}) {
  const doubled = [...logos, ...logos];
  return (
    <div
      className={cn(
        "flex w-max items-center",
        reverse
          ? "animate-[marquee-reverse_var(--dur)_linear_infinite]"
          : "animate-[marquee_var(--dur)_linear_infinite]",
        "hover:[animation-play-state:paused]"
      )}
      style={{ "--dur": duration } as React.CSSProperties}
    >
      {doubled.map((logo, i) => (
        <LogoPill key={`${logo.name}-${i}`} name={logo.name} svg={logo.svg} />
      ))}
    </div>
  );
}

export function LogoMarquee() {
  return (
    <div
      className="relative w-full overflow-hidden py-5 rounded-2xl bg-muted/30"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
      }}
    >
      <MarqueeRow logos={LOGOS_ROW_1} duration="30s" />
      <div className="mt-3">
        <MarqueeRow logos={LOGOS_ROW_2} reverse duration="36s" />
      </div>
    </div>
  );
}