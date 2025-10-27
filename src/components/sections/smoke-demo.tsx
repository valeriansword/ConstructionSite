"use client"

import { SmokeCard } from "@/components/ui/smoke-card"

export function SmokeCardDemo() {
  return (
    <section
      id="smoke"
      className="flex flex-col items-center justify-center py-20 gap-6 bg-transparent"
    >
      <h1 className="text-4xl md:text-5xl font-bold text-white text-center">
        SMOKE EFFECT
      </h1>
      <SmokeCard />
    </section>
  );
}
