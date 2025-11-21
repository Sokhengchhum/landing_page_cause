import {
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
  Twitter,
  Paintbrush as Pinterest,
  TicketIcon as TikTok,
} from "lucide-react"

export function DashboardFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <svg className="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              <span className="text-xl font-bold text-foreground">PRINTFUL</span>
            </div>
            <p className="text-sm font-semibold text-foreground">Fulfilling your ideas on demand</p>
            <p className="text-xs text-muted-foreground">
              Trusted to deliver 112.3M items
              <br />
              since 2013
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm">
            <a href="#" className="text-muted-foreground hover:text-foreground">
              Services
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              Integrations
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              Shipping
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              Policies
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              Your Privacy Choices
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              Feature requests
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              Blog
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              FAQ
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <div className="flex gap-4">
            <a href="#" className="text-muted-foreground hover:text-foreground">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              <Youtube className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              <Pinterest className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              <TikTok className="h-5 w-5" />
            </a>
          </div>

          <div className="flex items-center gap-4 text-center text-xs text-muted-foreground md:text-right">
            <a href="#" className="hover:text-foreground">
              Recent updates
            </a>
          </div>
        </div>

        <div className="mt-4 text-center text-xs text-muted-foreground">
          © 2013 - 2025 All Rights reserved. Printful Inc. 11025 Westlake Dr. Charlotte, North Carolina 28273
        </div>

        <div className="mt-8 flex justify-end">
          <a href="#" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <span>Back to top</span>
            <span>↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
