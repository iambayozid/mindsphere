"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, HeartHandshake, ShieldAlert, Users, Award, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import Navbar from "@/components/navbar";
import { Footer } from "@/components/footer";

// --- Mock Data (To be replaced with Backend calls for Admin Dashboard) ---

const IMPACT_STATS = [
  { label: "Community Members", value: "5,000+" },
  { label: "Resources Shared", value: "1,200+" },
  { label: "Active Volunteers", value: "150+" },
  { label: "Countries Reached", value: "12" },
];

const WHAT_WE_DO = [
  {
    title: "Peer Support",
    description: "Safe, moderated spaces where teenagers can connect and support each other.",
    icon: Users,
  },
  {
    title: "Self-help Tools",
    description: "Actionable, research-based exercises for daily mental wellness.",
    icon: BookOpen,
  },
  {
    title: "Resource Library",
    description: "A curated collection of books, guides, and podcasts vetted by professionals.",
    icon: HeartHandshake,
  },
  {
    title: "Crisis Helpline",
    description: "Immediate access to verified national hotlines and chat services.",
    icon: ShieldAlert,
  },
  {
    title: "Awareness",
    description: "Initiatives designed to break the stigma around teenage mental health.",
    icon: MessageCircle,
  },
  {
    title: "Certification",
    description: "Training programs to equip volunteers with empathetic support skills.",
    icon: Award,
  },
];

const TEAM_MEMBERS = [
  { id: 1, name: "Aria Sterling", role: "Founder & Director", department: "Leadership", image: "AS", accent: "violet" },
  { id: 2, name: "David Chen", role: "Head of Community", department: "Community", image: "DC", accent: "emerald" },
  { id: 3, name: "Maya Patel", role: "Lead Designer", department: "Design", image: "MP", accent: "pink" },
  { id: 4, name: "Sam Wilson", role: "Content Strategist", department: "Content", image: "SW", accent: "amber" },
  { id: 5, name: "Elena Rodriguez", role: "Peer Moderator", department: "Community", image: "ER", accent: "violet" },
  { id: 6, name: "James Thorne", role: "Editorial Lead", department: "Content", image: "JT", accent: "emerald" },
];

const DEPARTMENTS = ["All", "Leadership", "Community", "Design", "Content"];

const ACCENT_IMG: Record<string, string> = {
  violet: "bg-primary/5 text-primary",
  emerald: "bg-emerald-500/5 text-emerald-500",
  pink: "bg-pink-500/5 text-pink-500",
  amber: "bg-amber-500/5 text-amber-500",
};

// --- Main Component ---

export default function AboutPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  
  // State for the recruiting toggle (simulating backend config)
  const isRecruiting = true; 

  const filteredTeam = activeFilter === "All" 
    ? TEAM_MEMBERS 
    : TEAM_MEMBERS.filter(member => member.department === activeFilter);

  return (
    <>
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-16">
        <Navbar />
        
        {/* 1. Hero Section */}
        <section
          className={cn(
            "relative overflow-hidden rounded-3xl border border-border/30 bg-muted/40",
            "p-10 md:p-16 text-center"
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
            <div className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-background px-3 py-1 text-[11px] text-muted-foreground mb-6">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              Teens for teens, you are not alone
            </div>
            <h1 className="text-3xl md:text-5xl font-medium tracking-tight mb-4">
              The mind is a vast sphere. <br className="hidden md:block" />
              We're here to help you navigate it.
            </h1>
            <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Mindsphere was built by teenagers who understand the weight of growing up in today's world. We provide the tools, community, and support we wish we had.
            </p>
          </div>
        </section>

        {/* 2. Story / About Us */}
        <section className="grid md:grid-cols-2 gap-8 items-center">
          {/* Illustration Area */}
          <div className="aspect-square rounded-3xl bg-muted border border-border/50 flex items-center justify-center overflow-hidden relative">
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
            <img src={'/hero-mind.png'}/>
          </div>
          
          <div className="space-y-5">
            <h2 className="text-2xl md:text-3xl font-medium tracking-tight">Our Story</h2>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                It started with a simple realization: when teenagers struggle with their mental health, they rarely turn to adults first. They turn to their friends. But what happens when your friends don't know how to help?
              </p>
              <p>
                Mindsphere was born out of this gap. We wanted to create a space that didn't feel clinical or intimidating. A digital sanctuary built specifically for our generation, where seeking help feels as natural as sending a text.
              </p>
            </div>
            <div className="pt-2">
              <a 
                href="#vision" 
                className="inline-flex h-9 items-center justify-center rounded-full bg-primary px-5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Read Our Vision
              </a>
            </div>
          </div>
        </section>

        {/* 3. Our Impact */}
        <section className="text-center space-y-8">
          <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-widest">
            Our Impact
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {IMPACT_STATS.map((stat, idx) => (
              <div key={idx} className="flex flex-col space-y-1.5 p-6 rounded-2xl border border-border/50 bg-background transition-colors hover:border-border">
                <span className="text-3xl font-medium tracking-tight text-foreground">{stat.value}</span>
                <span className="text-[11px] text-muted-foreground font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 4. What We Do */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-widest">
              What We Do
            </p>
            <h2 className="text-2xl font-medium tracking-tight">Comprehensive support</h2>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {WHAT_WE_DO.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex gap-4 p-5 rounded-2xl border border-border/50 bg-background transition-colors hover:border-border">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-1">{item.title}</h3>
                    <p className="text-[12px] text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. Vision */}
        <section id="vision" className="rounded-3xl bg-primary/5 border border-primary/10 p-10 text-center space-y-6">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <HeartHandshake className="h-4 w-4 text-primary" />
          </div>
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-foreground">
            A world where no teenager has to fight their battles in silence.
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
            We envision a future where mental health education is as common as math class, where peer support is universally accessible, and where reaching out for help is celebrated as an act of courage.
          </p>
        </section>

        {/* 6. Team Members */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-widest">
                Our Team
              </p>
              <h2 className="text-2xl font-medium tracking-tight">The minds behind Mindsphere</h2>
            </div>
            
            {/* Filter Bar (Matches Blog Categories) */}
            <div className="flex flex-wrap gap-1.5">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setActiveFilter(dept)}
                  className={cn(
                    "px-3 py-1.5 rounded-full border text-[12px] transition-all",
                    activeFilter === dept 
                      ? "bg-primary/10 border-primary/30 text-primary font-medium" 
                      : "border-border/50 bg-background text-muted-foreground hover:border-primary/30 hover:text-primary"
                  )}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {filteredTeam.map((member) => (
              <div key={member.id} className="group flex flex-col rounded-2xl border border-border/50 bg-background overflow-hidden transition-all hover:-translate-y-0.5 hover:border-border">
                <div className={cn("aspect-[4/3] flex items-center justify-center relative overflow-hidden", ACCENT_IMG[member.accent])}>
                  <div className="absolute inset-0 opacity-[0.055]" style={{ backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)", backgroundSize: "14px 14px" }} />
                  <span className="text-2xl font-bold opacity-40 group-hover:scale-110 transition-transform duration-300">
                    {member.image}
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-0.5">
                  <h3 className="text-sm font-medium text-foreground">{member.name}</h3>
                  <p className="text-[11px] text-muted-foreground">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Join Us CTA */}
        <section className="relative overflow-hidden rounded-3xl border border-border/50 bg-background p-10 text-center">
          <div className="relative z-10 space-y-6 max-w-md mx-auto">
            <h2 className="text-2xl font-medium tracking-tight">Ready to make an impact?</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Whether you want to seek support, volunteer your time, or partner with us, there's a place for you in the Mindsphere.
            </p>
            <Link 
              href={isRecruiting ? "/recruitment" : "/waitlist"}
              className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-6 text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              {isRecruiting ? "Join Our Team" : "Join the Waitlist"}
              <ArrowRight className="ml-2 h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}