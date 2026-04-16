import { Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export function Newsletter() {
  return (
    <section className="w-full py-12 md:py-24">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div
          className={cn(
            "relative flex flex-col items-center overflow-hidden rounded-3xl border border-border/50",
            "bg-muted/30 px-6 py-12 text-center md:px-16 md:py-16",
          )}
        >
          {/* Icon */}
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Mail className="h-5 w-5 text-primary" />
          </div>

          {/* Text Content */}
          <h2 className="mb-4 text-2xl font-semibold tracking-tight md:text-4xl">
            Stay Connected
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
            Join our community to receive weekly mental wellness tips, inspiring
            stories of resilience, and updates on upcoming peer support events.
          </p>

          {/* Form */}
          <form className="mx-auto flex w-full max-w-md flex-col items-center gap-3 sm:flex-row">
            {/* <input
              type="email"
              placeholder="Enter your email address"
              required
              className={cn(
                "flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background",
                "file:border-0 file:bg-transparent file:text-sm file:font-medium",
                "placeholder:text-muted-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                "disabled:cursor-not-allowed disabled:opacity-50"
              )}
            /> */}
            <Input placeholder="Enter your email address" />
            <Button size={'lg'}>
              Subscribe
            </Button>
          </form>

          {/* Disclaimer */}
          <p className="mt-5 text-xs text-muted-foreground">
            We respect your privacy. You can unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
}
