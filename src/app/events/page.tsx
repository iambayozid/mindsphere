import Link from "next/link";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/navbar";
import { Footer } from "@/components/footer";

const CATEGORIES = [
  "All events",
  "Support Groups",
  "Workshops",
  "Social",
  "Webinars",
] as const;

const TAG_STYLES: Record<string, string> = {
  "Support Group":
    "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
  Workshop:
    "bg-primary/10 text-violet-700 dark:text-violet-300 border-primary/25",
  Social: "bg-pink-500/10 text-pink-700 dark:text-pink-300 border-pink-500/25",
  Webinar:
    "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25",
};

const AVATAR_STYLES: Record<string, string> = {
  DR: "bg-primary/15 text-violet-700 dark:text-violet-300",
  SJ: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  MK: "bg-pink-500/15 text-pink-700 dark:text-pink-300",
  AL: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
};

type Event = {
  slug: string;
  title: string;
  description: string;
  category: string;
  host: { initials: string; name: string };
  date: string;
  time: string;
  location: string;
  featured?: boolean;
  accent: string;
};

const EVENTS: Event[] = [
  {
    slug: "navigating-academic-stress",
    title: "Navigating Academic Stress & Burnout",
    description:
      "A guided session on managing school pressures, establishing boundaries, and practical grounding techniques for exam season.",
    category: "Workshop",
    host: { initials: "DR", name: "Dr. Rachel" },
    date: "Apr 18, 2026",
    time: "5:00 PM EST",
    location: "Virtual (Zoom)",
    featured: true,
    accent: "violet",
  },
  {
    slug: "weekly-peer-circle",
    title: "Weekly Peer Support Circle",
    description:
      "Our safe, moderated space to talk about how you're really feeling. No pressure to speak, just a place to be heard.",
    category: "Support Group",
    host: { initials: "SJ", name: "Sarah J." },
    date: "Apr 20, 2026",
    time: "7:00 PM EST",
    location: "Discord Voice",
    accent: "emerald",
  },
  {
    slug: "creative-writing-healing",
    title: "Creative Writing for Healing",
    description:
      "Learn how to use journaling and poetry to process complex emotions. Bring a notebook and your favorite pen.",
    category: "Workshop",
    host: { initials: "MK", name: "Maya K." },
    date: "Apr 25, 2026",
    time: "4:30 PM EST",
    location: "Virtual (Zoom)",
    accent: "pink",
  },
  {
    slug: "game-night-chill",
    title: "Friday Game Night & Chill",
    description:
      "Take a break from your thoughts. We're playing Jackbox, Among Us, and just hanging out. Good vibes only.",
    category: "Social",
    host: { initials: "AL", name: "Alex L." },
    date: "Apr 26, 2026",
    time: "8:00 PM EST",
    location: "Discord",
    accent: "amber",
  },
  {
    slug: "understanding-anxiety",
    title: "Understanding High-Functioning Anxiety",
    description:
      "A deep dive into what anxiety looks like when you seem 'fine' on the outside, and how to cope.",
    category: "Webinar",
    host: { initials: "DR", name: "Dr. Rachel" },
    date: "May 2, 2026",
    time: "6:00 PM EST",
    location: "Mindsphere Live",
    accent: "violet",
  },
  {
    slug: "art-therapy-intro",
    title: "Intro to Art Therapy Techniques",
    description:
      "Express what words can't. A beginner-friendly session on using colors and shapes for emotional release.",
    category: "Workshop",
    host: { initials: "MK", name: "Maya K." },
    date: "May 8, 2026",
    time: "5:00 PM EST",
    location: "Virtual (Zoom)",
    accent: "pink",
  },
];

const ACCENT_IMG: Record<string, string> = {
  violet: "bg-primary/5",
  emerald: "bg-emerald-500/5",
  pink: "bg-pink-500/5",
  amber: "bg-amber-500/5",
};

function EventCard({ event, featured }: { event: Event; featured?: boolean }) {
  // Extract just the day number for the calendar UI
  const dayNumber = event.date.split(" ")[1].replace(",", "");
  const monthStr = event.date.split(" ")[0];

  return (
    <Link
      href={`/events/${event.slug}`}
      className={cn(
        "group flex flex-col rounded-2xl border border-border/50 bg-background overflow-hidden",
        "transition-all duration-200 hover:border-border hover:-translate-y-0.5",
        featured && "md:col-span-2 md:flex-row"
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center relative overflow-hidden shrink-0",
          ACCENT_IMG[event.accent],
          featured ? "h-48 md:h-auto md:w-64 border-b md:border-b-0 md:border-r border-border/50" : "h-32 border-b border-border/50"
        )}
      >
        <div
          className="absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />
        
        {/* Calendar Tear-off UI */}
        <div className="relative z-10 flex flex-col items-center justify-center rounded-xl bg-background border border-border/50 shadow-sm w-20 h-24 transition-transform duration-300 group-hover:scale-105">
          <div className={cn(
            "w-full py-1 text-center text-[10px] font-bold uppercase tracking-wider text-white rounded-t-[11px]",
            event.accent === 'violet' ? 'bg-primary' : 
            event.accent === 'emerald' ? 'bg-emerald-500' : 
            event.accent === 'pink' ? 'bg-pink-500' : 'bg-amber-500'
          )}>
            {monthStr}
          </div>
          <div className="flex-1 flex items-center justify-center text-3xl font-medium tracking-tighter text-foreground">
            {dayNumber}
          </div>
        </div>
      </div>

      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex gap-1.5 flex-wrap">
          <span
            className={cn(
              "text-[10px] font-medium px-2 py-0.5 rounded-full border",
              TAG_STYLES[event.category] ?? "bg-muted text-muted-foreground border-border"
            )}
          >
            {event.category}
          </span>
        </div>

        <div>
          <h2 className={cn("font-medium leading-snug text-foreground mb-1.5", featured ? "text-[18px]" : "text-[15px]")}>
            {event.title}
          </h2>
          <p className="text-[12px] text-muted-foreground leading-relaxed line-clamp-2">
            {event.description}
          </p>
        </div>

        {/* Event Details */}
        <div className="flex flex-col gap-1.5 mt-1">
          <div className="flex items-center text-[11px] text-muted-foreground">
            <Clock className="w-3.5 h-3.5 mr-1.5 opacity-70" />
            {event.date} • {event.time}
          </div>
          <div className="flex items-center text-[11px] text-muted-foreground">
            <MapPin className="w-3.5 h-3.5 mr-1.5 opacity-70" />
            {event.location}
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border/50 mt-auto">
          <div className="flex items-center gap-1.5">
            <div
              className={cn(
                "w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-medium",
                AVATAR_STYLES[event.host.initials] ?? "bg-muted text-muted-foreground"
              )}
            >
              {event.host.initials}
            </div>
            <span className="text-[11px] text-muted-foreground">
              Hosted by {event.host.name}
            </span>
          </div>
          <span className="text-[11px] font-medium text-primary flex items-center gap-0.5 transition-[gap] duration-150 group-hover:gap-1.5">
            RSVP <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function EventsPage() {
  const featured = EVENTS.filter((e) => e.featured);
  const rest = EVENTS.filter((e) => !e.featured);

  return (
    <>
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <Navbar />
      
      {/* Hero Section */}
      <div
        className={cn(
          "relative overflow-hidden rounded-3xl border border-border/30 bg-muted/40",
          "p-10 text-center"
        )}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-background px-3 py-1 text-[11px] text-muted-foreground mb-4">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            Live Community Spaces
          </div>
          <h1 className="text-3xl md:text-4xl font-medium tracking-tight mb-3">
            Grow together in the Mind<span className="text-primary">sphere</span>
          </h1>
          <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
            Join our expert-led workshops, weekly peer support circles, and social hangouts. You don't have to navigate this alone.
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex gap-1.5 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={cn(
                "px-3 py-1.5 rounded-full border text-[12px] transition-all",
                cat === "All events"
                  ? "bg-primary/10 border-primary/30 text-primary dark:text-violet-300 font-medium"
                  : "border-border/50 bg-background text-muted-foreground hover:border-primary/30 hover:text-primary"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative">
          <svg
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/50"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="6" cy="6" r="4" />
            <path d="M10 10l2.5 2.5" strokeLinecap="round" />
          </svg>
          <Input
            placeholder="Search events..."
            className="pl-8 h-8 w-44 text-[12.5px] rounded-xl bg-background"
          />
        </div>
      </div>

      {/* Upcoming Featured Event */}
      <section>
        <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-widest mb-3">
          Next Up
        </p>
        <div className="grid grid-cols-1 gap-3">
          {featured.map((e) => (
            <EventCard key={e.slug} event={e} featured />
          ))}
        </div>
      </section>

      {/* Schedule */}
      <section>
        <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-widest mb-3">
          Schedule
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-3">
          {rest.map((e) => (
            <EventCard key={e.slug} event={e} />
          ))}
        </div>
      </section>
    </div>
    <Footer/>
    </>
  );
}