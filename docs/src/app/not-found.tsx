"use client";

import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { MorphingText } from "@/components/ui/morphing-text";

export default function NotFound() {
  return (
    <main
      id="main"
      data-not-found=""
      className="flex min-h-screen flex-col items-center justify-center gap-12 bg-background p-4 text-center"
    >
      <div className="w-full max-w-xl py-6">
        <MorphingText
          texts={["404", "Not Found"]}
          className="text-primary font-serif font-normal"
        />
      </div>
      <InteractiveHoverButton href="/docs">
        Return to Docs
      </InteractiveHoverButton>
    </main>
  );
}
