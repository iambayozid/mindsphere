import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/navbar";
import { Footer } from "@/components/footer";

const CATEGORIES = [
  "All posts",
  "Engineering",
  "Product",
  "Tutorials",
  "Releases",
] as const;

const TAG_STYLES: Record<string, string> = {
  Engineering:
    "bg-primary/10 text-violet-700 dark:text-violet-300 border-primary/25",
  "Local-first":
    "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
  Product: "bg-pink-500/10 text-pink-700 dark:text-pink-300 border-pink-500/25",
  Tutorial:
    "bg-primary/10 text-violet-700 dark:text-violet-300 border-primary/25",
  Release:
    "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
  Releases:
    "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25",
};

const AVATAR_STYLES: Record<string, string> = {
  AK: "bg-primary/15 text-violet-700 dark:text-violet-300",
  TM: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  LS: "bg-pink-500/15 text-pink-700 dark:text-pink-300",
  PR: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  JO: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
};

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  author: { initials: string; name: string };
  readTime: string;
  date: string;
  featured?: boolean;
  accent: string;
};

const POSTS: Post[] = [
  {
    slug: "triplit-nextjs-multiplayer",
    title:
      "Building multiplayer apps with Triplit and Next.js: a complete guide",
    excerpt:
      "Everything you need to know about wiring up a real-time, conflict-free local-first data layer — from schema design to sync.",
    tags: ["Engineering", "Local-first"],
    author: { initials: "AK", name: "Asha Kim" },
    readTime: "8 min read",
    date: "Apr 8, 2025",
    featured: true,
    accent: "violet",
  },
  {
    slug: "v0-3-release",
    title: "Mindsphere v0.3 — SSR support and new auth flows",
    excerpt:
      "The latest release ships server-side rendering, Better Auth integration, and an updated CLI scaffolder.",
    tags: ["Release"],
    author: { initials: "TM", name: "Tariq M." },
    readTime: "4 min read",
    date: "Apr 2, 2025",
    accent: "emerald",
  },
  {
    slug: "capacitor-vs-expo",
    title: "Why we chose Capacitor over Expo for cross-platform",
    excerpt:
      "A candid breakdown of our platform decision — what we gained, what we gave up, and what surprised us.",
    tags: ["Product"],
    author: { initials: "LS", name: "Lena S." },
    readTime: "6 min read",
    date: "Mar 28, 2025",
    accent: "pink",
  },
  {
    slug: "next-intl-setup",
    title: "Setting up next-intl for multilingual Next.js",
    excerpt:
      "Step-by-step: locale routing, message namespaces, and pluralisation rules.",
    tags: ["Tutorial"],
    author: { initials: "PR", name: "Priya R." },
    readTime: "5 min",
    date: "Mar 22, 2025",
    accent: "violet",
  },
  {
    slug: "optimistic-ui-triplit",
    title: "Optimistic UI patterns with Triplit",
    excerpt:
      "How to keep your UI snappy and conflict-free while syncing in the background.",
    tags: ["Engineering"],
    author: { initials: "JO", name: "James O." },
    readTime: "7 min",
    date: "Mar 18, 2025",
    accent: "amber",
  },
  {
    slug: "better-auth-case",
    title: "Own your auth: the case for Better Auth",
    excerpt:
      "Why we moved away from hosted auth and what we learned building our own.",
    tags: ["Product"],
    author: { initials: "AK", name: "Asha K." },
    readTime: "6 min",
    date: "Mar 10, 2025",
    accent: "emerald",
  },
  {
    slug: "tauri-csp",
    title: "Securing Tauri apps with CSP and sandboxing",
    excerpt:
      "A practical guide to locking down your desktop app before shipping to production.",
    tags: ["Tutorial"],
    author: { initials: "LS", name: "Lena S." },
    readTime: "9 min",
    date: "Mar 4, 2025",
    accent: "pink",
  },
  {
    slug: "ssr-vs-static",
    title: "Static export vs SSR: when to use each",
    excerpt:
      "Trade-offs explored with real benchmarks from the Mindsphere codebase.",
    tags: ["Engineering"],
    author: { initials: "TM", name: "Tariq M." },
    readTime: "4 min",
    date: "Feb 26, 2025",
    accent: "violet",
  },
  {
    slug: "cli-v1",
    title: "Mindsphere CLI v1.0 is here",
    excerpt:
      "Scaffold a full-stack local-first project in under 30 seconds with the new CLI.",
    tags: ["Releases"],
    author: { initials: "PR", name: "Priya R." },
    readTime: "3 min",
    date: "Feb 18, 2025",
    accent: "amber",
  },
];

const ACCENT_IMG: Record<string, string> = {
  violet: "bg-primary/5",
  emerald: "bg-emerald-500/5",
  pink: "bg-pink-500/5",
  amber: "bg-amber-500/5",
};

function MiniOrb() {
  return (
    <div className="relative w-13 h-13 mx-auto mb-5">
      <div className="absolute inset-0 rounded-full border border-violet-400/30 animate-spin [animation-duration:5s]">
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary" />
      </div>
      <div className="absolute inset-[10px] rounded-full border border-emerald-400/25 animate-[spin_8s_linear_infinite_reverse]">
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-emerald-500" />
      </div>
      <div className="absolute inset-5 rounded-full border border-pink-400/20 animate-spin [animation-duration:14s]">
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-pink-500" />
      </div>
      <div className="absolute inset-[22px] rounded-full bg-background border border-border/50 flex items-center justify-center text-[11px] font-medium text-primary">
        M
      </div>
    </div>
  );
}

function PostCard({ post, featured }: { post: Post; featured?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        "group flex flex-col rounded-2xl border border-border/50 bg-background overflow-hidden",
        "transition-all duration-200 hover:border-border hover:-translate-y-0.5",
        featured && "md:col-span-2",
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center relative overflow-hidden",
          ACCENT_IMG[post.accent],
          featured ? "h-40" : "h-20",
        )}
      >
        <div
          className="absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage:
              "radial-gradient(currentColor 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />
        <div className="relative z-10 w-8 h-8 rounded-full border border-current opacity-30 animate-spin [animation-duration:8s]">
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-current" />
        </div>
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex gap-1.5 flex-wrap">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                "text-[10px] font-medium px-2 py-0.5 rounded-full border",
                TAG_STYLES[tag] ??
                  "bg-muted text-muted-foreground border-border",
              )}
            >
              {tag}
            </span>
          ))}
        </div>

        <h2
          className={cn(
            "font-medium leading-snug text-foreground",
            featured ? "text-[17px]" : "text-[14px]",
          )}
        >
          {post.title}
        </h2>

        <p className="text-[12px] text-muted-foreground leading-relaxed flex-1">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between pt-2.5 border-t border-border/50 mt-auto">
          <div className="flex items-center gap-1.5">
            <div
              className={cn(
                "w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-medium",
                AVATAR_STYLES[post.author.initials] ??
                  "bg-muted text-muted-foreground",
              )}
            >
              {post.author.initials}
            </div>
            <span className="text-[11px] text-muted-foreground">
              {post.author.name} · {post.readTime}
            </span>
          </div>
          <span className="text-[11px] text-primary flex items-center gap-0.5 transition-[gap] duration-150 group-hover:gap-1">
            Read <ArrowRight className="w-2.5 h-2.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function BlogPage() {
  const featured = POSTS.filter((p) => p.featured);
  const rest = POSTS.filter((p) => !p.featured);

  return (
    <>
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <Navbar />
        {/* Hero */}
        <div
          className={cn(
            "relative overflow-hidden rounded-3xl border border-border/30 bg-muted/40",
            "p-10 text-center",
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
            {/* <MiniOrb /> */}
            <div className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-background px-3 py-1 text-[11px] text-muted-foreground mb-4">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              Mindsphere blog
            </div>
            <h1 className="text-3xl md:text-4xl font-medium tracking-tight mb-3">
              Ideas from the Mind<span className="text-primary">sphere</span>
            </h1>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
              Deep dives on local-first development, multiplayer UX, open-source
              tooling, and the Mindsphere ecosystem.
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
                  cat === "All posts"
                    ? "bg-primary/10 border-primary/30 text-primary dark:text-violet-300 font-medium"
                    : "border-border/50 bg-background text-muted-foreground hover:border-primary/30 hover:text-primary",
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
              placeholder="Search posts..."
              className="pl-8 h-8 w-44 text-[12.5px] rounded-xl bg-background"
            />
          </div>
        </div>

        {/* Featured */}
        <section>
          <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-widest mb-3">
            Featured
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {featured.map((p) => (
              <PostCard key={p.slug} post={p} featured />
            ))}
            {POSTS.slice(1, 3).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>

        {/* All posts */}
        <section>
          <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-widest mb-3">
            All posts
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {rest.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
