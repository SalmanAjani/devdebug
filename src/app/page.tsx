import Link from "next/link";
import { ArrowRight, Bug, CircleCheck, Terminal } from "lucide-react";

import { auth } from "@/auth";

export default async function Home() {
  const session = await auth();

  return (
    <div className="relative flex min-h-svh flex-col bg-background text-foreground">
      {/* Minimal top bar */}
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background">
            <Bug className="size-4" />
          </span>
          <span className="text-base font-semibold tracking-tight">
            DevDebug
          </span>
        </Link>

        <nav className="flex items-center gap-2">
          {session ? (
            <Link
              href="/dashboard"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
            >
              Dashboard
              <ArrowRight className="size-3.5" />
            </Link>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="inline-flex h-8 items-center rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
              >
                Get started
              </Link>
            </>
          )}
        </nav>
      </header>

      {/* Hero section */}
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <Terminal className="size-3.5 text-foreground" />
          <span>AI-enhanced debugging journal</span>
        </div>

        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Never solve the same bug twice.
        </h1>

        <p className="mt-4 max-w-xl text-base text-muted-foreground text-balance sm:text-lg">
          Capture errors, root causes, and working fixes in one searchable
          knowledge base — so your debugging context is always seconds away.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {session ? (
            <Link
              href="/dashboard"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
            >
              Open Dashboard
              <ArrowRight className="size-4" />
            </Link>
          ) : (
            <>
              <Link
                href="/register"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
              >
                Create free account
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/sign-in"
                className="inline-flex h-10 items-center rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                Sign in
              </Link>
            </>
          )}
        </div>

        {/* Compact sample entry preview */}
        <div className="mt-14 w-full max-w-xl rounded-xl border border-border bg-card p-5 text-left shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-status-resolved/15 px-2.5 py-0.5 text-xs font-medium text-status-resolved">
              <CircleCheck className="size-3.5" />
              Resolved
            </span>
            <div className="flex items-center gap-1.5 text-xs">
              <span className="rounded-md bg-tech-frontend/15 px-2 py-0.5 font-medium text-tech-frontend">
                Next.js
              </span>
              <span className="rounded-md bg-tech-database/15 px-2 py-0.5 font-medium text-tech-database">
                Prisma
              </span>
            </div>
          </div>

          <h2 className="mt-3 text-sm font-semibold text-foreground">
            Hydration mismatch on locale-formatted timestamps
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            <span className="font-medium text-foreground">Root cause:</span>{" "}
            Server rendered UTC while client formatted in local timezone.{" "}
            <span className="font-medium text-foreground">Fix:</span> Format
            relative dates after mount or pass explicit{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-[11px] text-foreground">
              timeZone
            </code>
            .
          </p>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-5xl px-6 py-6 text-center text-xs text-muted-foreground">
        DevDebug · Built for developers who ship.
      </footer>
    </div>
  );
}
