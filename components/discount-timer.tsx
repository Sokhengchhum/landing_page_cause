"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export function DiscountTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 23,
    minutes: 46,
    seconds: 4,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else if (prev.days > 0) {
          return { days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="rounded-lg bg-card p-8 shadow-sm">
      <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
        <div className="flex-1 space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Claim your discount now and save big!</h2>
          <p className="text-sm text-muted-foreground">
            See what your designs look like in real life. Order up to 3 products with your special welcome discount.
          </p>

          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">{String(timeLeft.days).padStart(2, "0")}</div>
              <div className="text-xs text-muted-foreground">Days</div>
            </div>
            <span className="text-2xl font-bold text-foreground">:</span>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">{String(timeLeft.hours).padStart(2, "0")}</div>
              <div className="text-xs text-muted-foreground">Hours</div>
            </div>
            <span className="text-2xl font-bold text-foreground">:</span>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">{String(timeLeft.minutes).padStart(2, "0")}</div>
              <div className="text-xs text-muted-foreground">Minutes</div>
            </div>
            <span className="text-2xl font-bold text-foreground">:</span>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">{String(timeLeft.seconds).padStart(2, "0")}</div>
              <div className="text-xs text-muted-foreground">Seconds</div>
            </div>
          </div>

          <Button className="bg-muted text-muted-foreground hover:bg-muted/80">Order now</Button>
        </div>

        <div className="relative">
          <div className="relative h-48 w-48 rounded-full bg-gradient-to-br from-primary/20 to-primary/5">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-32 w-32 items-center justify-center rounded-2xl bg-primary shadow-lg">
                <span className="text-3xl font-bold text-primary-foreground">-30%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
