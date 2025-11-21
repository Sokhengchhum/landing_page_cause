"use client"

import { X } from "lucide-react"
import { useState } from "react"

export function PromoBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="relative overflow-hidden rounded-lg bg-card shadow-sm">
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-4 top-4 z-10 text-muted-foreground hover:text-foreground"
        aria-label="Close banner"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="flex flex-col items-center gap-6 p-6 md:flex-row md:gap-8 md:p-8">
        <div className="relative w-full overflow-hidden rounded-lg bg-[#F5A623] md:w-1/2">
          <img src="/person-wearing-black-hoodie-with-colorful-geometri.png" alt="Dogecore hoodie design" className="h-full w-full object-cover" />
          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <span className="rounded bg-black/70 px-2 py-1 text-xs font-bold text-white">8:10</span>
          </div>
        </div>

        <div className="flex-1 space-y-3">
          <h2 className="text-2xl font-bold text-foreground">MEET DOGECORE</h2>
          <h3 className="text-sm font-semibold text-foreground">dogecore's no-nonsense success tips</h3>
          <p className="text-sm text-muted-foreground">
            Discover how dogecore turned memes into a thriving brand. Hilarious stories, solid advice, and unfiltered
            insight await—don't miss it!
          </p>
        </div>
      </div>
    </div>
  )
}
