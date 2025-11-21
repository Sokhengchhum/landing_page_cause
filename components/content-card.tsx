"use client"

import { X, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function ContentCard() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="relative rounded-lg bg-card p-6 shadow-sm">
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
        aria-label="Close card"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="flex flex-col gap-6 md:flex-row md:items-center">
        <div className="w-full overflow-hidden rounded-lg md:w-1/3">
          <img
            src="/people-wearing-custom-printed-hoodies.png"
            alt="Hoodie design inspiration"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex-1 space-y-4">
          <h3 className="text-xl font-bold text-foreground">32 Hoodie Design Ideas to Get You Inspired</h3>
          <p className="text-sm text-muted-foreground">
            Discover cool and creative ideas to try out when designing hoodies.
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>13 min. read time</span>
          </div>
          <Button className="bg-muted text-muted-foreground hover:bg-muted/80">Check them out</Button>
        </div>
      </div>
    </div>
  )
}
