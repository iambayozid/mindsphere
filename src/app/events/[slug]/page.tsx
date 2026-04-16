import Link from "next/link";
import { ArrowLeft, Calendar, Clock, MapPin, Share2, CalendarPlus, Users, Puzzle } from "lucide-react";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";

const TAG_STYLES: Record<string, string> = {
  Engineering: "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25",
  "Local-first": "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
  Workshop: "bg-pink-500/10 text-pink-700 dark:text-pink-300 border-pink-500/25",
  Community: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
  Design: "bg-pink-500/10 text-pink-700 dark:text-pink-300 border-pink-500/25",
  Release: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25",
};

const AVATAR_STYLES: Record<string, string> = {
  AK: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
  TM: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  LS: "bg-pink-500/15 text-pink-700 dark:text-pink-300",
  JO: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
};

type Speaker = { initials: string; name: string; role: string };
type ScheduleItem = { time: string; title: string; subtitle: string; color: string };
type RelatedEvent = { slug: string; title: string; date: string; tag: string };

type Event = {
  slug: string;
  title: string;
  titleAccent: string;
  tags: string[];
  isLive?: boolean;
  date: string;
  time: string;
  location: string;
  format: string;
  registeredCount: number;
  totalSpots: number;
  price: "free" | number;
  description: string[];
  schedule: ScheduleItem[];
  speakers: Speaker[];
  related: RelatedEvent[];
};

const EVENTS: Event[] = [
  {
    slug: "live-workshop-may-2025",
    title: "Building with ",
    titleAccent: "Mindsphere — live workshop",
    tags: ["Engineering", "Local-first", "Workshop"],
    isLive: true,
    date: "Friday, 9 May 2025",
    time: "14:00 – 17:00 BST",
    location: "Online · Discord stage",
    format: "Live workshop + Q&A",
    registeredCount: 214,
    totalSpots: 300,
    price: "free",
    description: [
      "Join the Mindsphere core team for a hands-on three-hour workshop covering everything from scaffolding your first project to shipping a production-ready local-first app with real-time multiplayer sync.",
      "We'll walk through Triplit schema design, Better Auth setup, SSR vs static export trade-offs, and deploying to Vercel — all live with Q&A after each section. Beginners welcome; some Next.js experience helpful.",
      "You'll leave with a working starter repo, a recorded session link, and direct access to the team in our Discord community.",
    ],
    schedule: [
      { time: "14:00", title: "Welcome & project setup", subtitle: "CLI scaffolding, repo tour, dev environment", color: "bg-violet-500" },
      { time: "14:30", title: "Local-first data with Triplit", subtitle: "Schema design, queries, optimistic UI patterns", color: "bg-emerald-500" },
      { time: "15:15", title: "Auth & user sessions with Better Auth", subtitle: "Session management, protected routes, social login", color: "bg-violet-500" },
      { time: "15:55", title: "Break", subtitle: "10 minutes", color: "bg-muted-foreground/40" },
      { time: "16:05", title: "Deploying SSR + Capacitor native builds", subtitle: "Vercel config, iOS/Android packaging, Tauri desktop", color: "bg-pink-500" },
      { time: "16:45", title: "Open Q&A + community showcase", subtitle: "Live questions, project demos from attendees", color: "bg-amber-500" },
    ],
    speakers: [
      { initials: "AK", name: "Asha Kim", role: "Core team · Triplit" },
      { initials: "TM", name: "Tariq M.", role: "Core team · Auth" },
      { initials: "LS", name: "Lena S.", role: "Mobile · Capacitor" },
      { initials: "JO", name: "James O.", role: "DevRel · Community" },
    ],
    related: [
      { slug: "triplit-deep-dive", title: "Triplit deep dive — advanced sync patterns", date: "May 23 · Online", tag: "Engineering" },
      { slug: "office-hours", title: "Mindsphere office hours — open to all", date: "Every Thursday · Discord", tag: "Community" },
      { slug: "shadcn-theming", title: "shadcn/ui theming for Mindsphere apps", date: "Jun 6 · Online", tag: "Design" },
      { slug: "v1-launch", title: "v1.0 launch event — live stream", date: "Jun 20 · YouTube", tag: "Release" },
    ],
  },
];

function EventOrb() {
  return (
    <div className="relative w-20 h-20 flex-shrink-0">
      <div className="absolute inset-0 rounded-full border border-violet-400/30 animate-spin [animation-duration:5s]">
        <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-violet-500" />
      </div>
      <div className="absolute inset-[14px] rounded-full border border-emerald-400/25 animate-[spin_8s_linear_infinite_reverse]">
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-emerald-500" />
      </div>
      <div className="absolute inset-7 rounded-full border border-pink-400/20 animate-spin [animation-duration:13s]">
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-pink-500" />
      </div>
      <div className="absolute inset-[32px] rounded-full bg-background border border-border/50 flex items-center justify-center text-[13px] font-medium text-violet-500">
        M
      </div>
    </div>
  );
}

export default function EventPage({ params }: { params: { slug: string } }) {
  const event = EVENTS.find((e) => e.slug === params.slug);
  if (!event) notFound();

  const pct = Math.round((event.registeredCount / event.totalSpots) * 100);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Back */}
      <Link
        href="/events"
        className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to events
      </Link>

      {/* Hero banner */}
      <div className="relative overflow-hidden rounded-3xl border border-border/30 bg-muted/40 px-8 py-10">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div className="relative z-10 flex flex-col sm:flex-row items-start gap-6">
          <EventOrb />
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {event.isLive && (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-medium px-2.5 py-1 rounded-full border bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  Live event
                </span>
              )}
              {event.tags.map((tag) => (
                <span
                  key={tag}
                  className={cn("text-[10px] font-medium px-2.5 py-1 rounded-full border", TAG_STYLES[tag])}
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-2xl md:text-3xl font-medium tracking-tight leading-snug mb-3">
              {event.title}
              <span className="text-violet-500">{event.titleAccent}</span>
            </h1>
            <div className="flex flex-wrap gap-4">
              {[
                { icon: Calendar, label: event.date },
                { icon: Clock, label: event.time },
                { icon: MapPin, label: event.location },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
                  <Icon className="w-3.5 h-3.5 opacity-55" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { value: event.registeredCount.toString(), label: "Registered" },
          { value: "3h", label: "Duration" },
          { value: event.speakers.length.toString(), label: "Speakers" },
        ].map(({ value, label }) => (
          <div key={label} className="bg-muted/50 rounded-xl p-3">
            <div className="text-xl font-medium">{value}</div>
            <div className="text-[11px] text-muted-foreground">{label}</div>
          </div>
        ))}
      </div>

      {/* Body layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4 items-start">
        {/* Main */}
        <div className="space-y-4">
          {/* About */}
          <div className="rounded-2xl border border-border/50 bg-background p-5">
            <p className="text-[10px] font-medium text-muted-foreground/60 uppercase tracking-widest mb-3">
              About this event
            </p>
            <div className="space-y-3">
              {event.description.map((para, i) => (
                <p key={i} className="text-[13px] text-muted-foreground leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* Schedule */}
          <div className="rounded-2xl border border-border/50 bg-background p-5">
            <p className="text-[10px] font-medium text-muted-foreground/60 uppercase tracking-widest mb-4">
              Schedule
            </p>
            <div className="divide-y divide-border/50">
              {event.schedule.map((item, i) => (
                <div key={i} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                  <span className="w-12 flex-shrink-0 text-[11px] font-medium text-muted-foreground/60 pt-0.5">
                    {item.time}
                  </span>
                  <div className={cn("w-2 h-2 rounded-full flex-shrink-0 mt-1.5", item.color)} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-medium">{item.title}</div>
                    <div className="text-[11.5px] text-muted-foreground mt-0.5">{item.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Speakers */}
          <div className="rounded-2xl border border-border/50 bg-background p-5">
            <p className="text-[10px] font-medium text-muted-foreground/60 uppercase tracking-widest mb-4">
              Speakers
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {event.speakers.map((spk) => (
                <div
                  key={spk.initials}
                  className="flex items-center gap-2.5 p-3 rounded-xl border border-border/50 bg-muted/30"
                >
                  <div
                    className={cn(
                      "w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-medium flex-shrink-0",
                      AVATAR_STYLES[spk.initials]
                    )}
                  >
                    {spk.initials}
                  </div>
                  <div>
                    <div className="text-[13px] font-medium leading-none">{spk.name}</div>
                    <div className="text-[11px] text-muted-foreground mt-1">{spk.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Related events */}
          <div className="rounded-2xl border border-border/50 bg-background p-5">
            <p className="text-[10px] font-medium text-muted-foreground/60 uppercase tracking-widest mb-4">
              More events
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {event.related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/events/${rel.slug}`}
                  className="group p-3.5 rounded-xl border border-border/50 hover:border-violet-500/30 transition-all hover:-translate-y-0.5"
                >
                  <span
                    className={cn(
                      "inline-block text-[10px] font-medium px-2 py-0.5 rounded-full border mb-2",
                      TAG_STYLES[rel.tag]
                    )}
                  >
                    {rel.tag}
                  </span>
                  <div className="text-[13px] font-medium leading-snug mb-1">{rel.title}</div>
                  <div className="text-[11px] text-muted-foreground">{rel.date}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-3">
          {/* Registration card */}
          <div className="rounded-2xl border border-border/50 bg-background p-5 space-y-4">
            <div className="text-center">
              <div className={cn("text-3xl font-medium tracking-tight", event.price === "free" ? "text-emerald-600 dark:text-emerald-400" : "")}>
                {event.price === "free" ? "Free" : `$${event.price}`}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                {event.price === "free" ? "No payment required" : "per person"}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[12px]">
                <span className="text-muted-foreground">Spots filled</span>
                <span className="font-medium">{event.registeredCount} / {event.totalSpots}</span>
              </div>
              <Progress value={pct} className="h-1 bg-muted [&>div]:bg-violet-500" />
            </div>

            <Button className="w-full rounded-xl bg-violet-600 hover:bg-violet-700 text-white h-11 text-[13.5px]">
              Reserve your spot
            </Button>

            <Separator />

            <div className="space-y-3">
              {[
                { icon: Calendar, label: "Date", value: event.date },
                { icon: Clock, label: "Time", value: event.time },
                { icon: MapPin, label: "Location", value: event.location },
                { icon: Puzzle, label: "Format", value: event.format },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                    <Icon className="w-3.5 h-3.5 opacity-50" />
                  </div>
                  <div>
                    <div className="text-[11px] text-muted-foreground">{label}</div>
                    <div className="text-[12.5px] font-medium">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" className="rounded-xl text-[12px] h-9 gap-1.5">
                <Share2 className="w-3 h-3" /> Share
              </Button>
              <Button variant="outline" size="sm" className="rounded-xl text-[12px] h-9 gap-1.5">
                <CalendarPlus className="w-3 h-3" /> Add to cal
              </Button>
            </div>
          </div>

          {/* Organiser */}
          <div className="rounded-2xl border border-border/50 bg-background p-4">
            <p className="text-[10px] font-medium text-muted-foreground/60 uppercase tracking-widest mb-3">
              Organised by
            </p>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-violet-500/12 flex items-center justify-center flex-shrink-0">
                <span className="text-[13px] font-medium text-violet-600 dark:text-violet-400">M</span>
              </div>
              <div>
                <div className="text-[13px] font-medium">Mindsphere</div>
                <div className="text-[11px] text-muted-foreground">Open-source · 1.2k members</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}