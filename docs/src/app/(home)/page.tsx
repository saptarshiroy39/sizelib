import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import Github from "@thesvg/react/github";
import Python from "@thesvg/react/python";
import { InstallTabs } from "@/components/InstallTabs";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { appVersion, gitConfig, pypiUrl, repoUrl } from "@/lib/shared";

export default function HomePage() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-3 pb-4 md:pt-4 md:pb-6">
      <section className="my-auto grid w-full items-center gap-3 py-2 sm:gap-6 md:grid-cols-[1fr_auto] md:gap-10 md:py-4">
        <Image
          src="/Sizelib.svg"
          alt="Sizelib logo"
          width={256}
          height={256}
          preload
          draggable={false}
          className="mx-auto size-20 select-none motion-safe:animate-float sm:size-28 md:order-last md:size-64 lg:size-80"
        />
        <div className="min-w-0 text-center md:text-start">
          <a
            target="_blank"
            rel="noreferrer noopener"
            href={`${repoUrl}/releases/latest`}
            className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-fd-muted-foreground transition-colors hover:bg-fd-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-fd-foreground sm:mb-4 sm:text-sm"
          >
            Latest Release
            <span className="h-3.5 w-px bg-fd-border sm:h-4" />
            <span className="font-mono text-xs font-medium text-fd-primary sm:text-[13px]">
              {appVersion}
            </span>
            <IconArrowRight className="size-3.5" aria-hidden="true" />
          </a>
          <h1 className="text-[clamp(1.75rem,1.1rem+2.2vw,3rem)] leading-[1.12] text-balance tracking-tight">
            Zero-dependency Python{" "}
            <span className="text-fd-primary">unit helpers</span> &amp;
            humanizers
          </h1>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-pretty text-fd-muted-foreground sm:mt-4 sm:text-base md:mx-0 lg:text-lg">
            Scale byte sizes, durations, frequencies, and transfer rates with{" "}
            <code>size</code>, <code>time</code>, <code>freq</code>, and{" "}
            <code>rate</code>, and format raw values using{" "}
            <code>human_size()</code>, <code>human_time()</code>,{" "}
            <code>human_freq()</code>, and <code>human_rate()</code>.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-5 sm:gap-3 md:justify-start">
            <InteractiveHoverButton href="/docs">
              Get started
            </InteractiveHoverButton>
            <a
              target="_blank"
              rel="noreferrer noopener"
              href={pypiUrl}
              className="inline-flex items-center gap-2 rounded-full border px-6 py-2 text-xs font-semibold transition-colors hover:bg-fd-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-fd-foreground sm:text-sm"
            >
              <Python variant="mono" aria-hidden="true" className="size-4" />
              PyPI
            </a>
            <a
              target="_blank"
              rel="noreferrer noopener"
              href={repoUrl}
              className="inline-flex items-center gap-2 rounded-full border px-6 py-2 text-xs font-semibold transition-colors hover:bg-fd-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-fd-foreground sm:text-sm"
            >
              <Github variant="mono" aria-hidden="true" className="size-4" />
              GitHub
            </a>
          </div>
          <div className="mx-auto mt-5 max-w-xl text-start sm:mt-6 md:mx-0">
            <InstallTabs />
            <p className="mt-2 text-center text-xs text-fd-muted-foreground sm:mt-2.5 sm:text-sm md:text-start">
              Want to verify your setup or explore install options?{" "}
              <Link
                href="/docs/installation"
                className="font-medium underline underline-offset-4 hover:text-fd-foreground"
              >
                See the install guide
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <footer className="flex flex-col items-center justify-between gap-2 border-t pt-3 font-mono text-xs text-fd-muted-foreground sm:flex-row sm:gap-4 sm:pt-5 sm:text-sm">
        <p>
          © {currentYear}{" "}
          <a
            target="_blank"
            rel="noreferrer noopener"
            href="https://saptarshiroy.com"
            className="font-medium text-fd-foreground underline underline-offset-4 transition-colors hover:text-fd-primary"
          >
            SR
          </a>
          . All rights reserved.
        </p>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1"
        >
          <Link
            href="/docs"
            className="transition-colors hover:text-fd-foreground"
          >
            Docs
          </Link>
          <span aria-hidden="true">·</span>
          <a
            target="_blank"
            rel="noreferrer noopener"
            href={pypiUrl}
            className="transition-colors hover:text-fd-foreground"
          >
            PyPI
          </a>
          <span aria-hidden="true">·</span>
          <a
            target="_blank"
            rel="noreferrer noopener"
            href={repoUrl}
            className="transition-colors hover:text-fd-foreground"
          >
            GitHub
          </a>
          <span aria-hidden="true">·</span>
          <a
            target="_blank"
            rel="noreferrer noopener"
            href={`${repoUrl}/releases/latest`}
            className="transition-colors hover:text-fd-foreground"
          >
            Releases
          </a>
          <span aria-hidden="true">·</span>
          <a
            target="_blank"
            rel="noreferrer noopener"
            href="/llms.txt"
            className="transition-colors hover:text-fd-foreground"
          >
            llms.txt
          </a>
          <span aria-hidden="true">·</span>
          <a
            target="_blank"
            rel="noreferrer noopener"
            href={`${repoUrl}/blob/${gitConfig.branch}/LICENSE`}
            className="transition-colors hover:text-fd-foreground"
          >
            MIT
          </a>
        </nav>
      </footer>
    </div>
  );
}
