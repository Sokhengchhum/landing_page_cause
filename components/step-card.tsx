import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"

interface StepCardProps {
  step: number
  title: string
  description: string
  duration: string
  illustration: "design" | "store" | "publish" | "billing"
  buttonVariant: "primary" | "secondary"
}

export function StepCard({ step, title, description, duration, illustration, buttonVariant }: StepCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
      <CardContent className="flex-1 p-6">
        {/* Illustration */}
        <div className="mb-6 flex aspect-square items-center justify-center rounded-lg bg-gradient-to-br from-gray-50 to-gray-100">
          <StepIllustration type={illustration} />
        </div>

        {/* Content */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">Step {step}</p>
          <h3 className="text-xl font-bold text-foreground">{title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
          <p className="text-sm text-muted-foreground">{duration}</p>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <Button
          className={
            buttonVariant === "primary"
              ? "w-full bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white"
              : "w-full bg-muted text-muted-foreground hover:bg-muted/80"
          }
        >
          Start
        </Button>
      </CardFooter>
    </Card>
  )
}

function StepIllustration({ type }: { type: string }) {
  const illustrations = {
    design: (
      <svg viewBox="0 0 200 200" className="h-32 w-32">
        {/* Browser window */}
        <rect x="30" y="40" width="140" height="100" fill="white" stroke="#E5E7EB" strokeWidth="2" rx="4" />
        <circle cx="40" cy="50" r="3" fill="#FF6B6B" />
        <circle cx="50" cy="50" r="3" fill="#FFE66D" />
        <circle cx="60" cy="50" r="3" fill="#4ECDC4" />

        {/* T-shirt */}
        <path
          d="M110 80 Q110 70 120 70 L130 70 Q140 70 140 80 L140 110 Q140 120 130 120 L120 120 Q110 120 110 110 Z"
          fill="#4ECDC4"
          stroke="#2C3E50"
          strokeWidth="1.5"
        />
        <rect x="115" y="75" width="20" height="8" fill="white" opacity="0.3" />

        {/* Star icon */}
        <path d="M55 90 L57 96 L63 96 L58 100 L60 106 L55 102 L50 106 L52 100 L47 96 L53 96 Z" fill="#FFE66D" />
      </svg>
    ),
    store: (
      <svg viewBox="0 0 200 200" className="h-32 w-32">
        {/* Store front */}
        <rect x="50" y="70" width="100" height="80" fill="white" stroke="#E5E7EB" strokeWidth="2" rx="4" />

        {/* Awning */}
        <path
          d="M45 70 Q50 60 55 70 Q60 60 65 70 Q70 60 75 70 Q80 60 85 70 Q90 60 95 70 Q100 60 105 70 Q110 60 115 70 Q120 60 125 70 Q130 60 135 70 Q140 60 145 70 Q150 60 155 70"
          fill="#4ECDC4"
          stroke="#2C3E50"
          strokeWidth="1.5"
        />

        {/* Platform icons */}
        <circle cx="80" cy="100" r="12" fill="#95E1D3" />
        <circle cx="100" cy="100" r="12" fill="#4ECDC4" />
        <circle cx="120" cy="100" r="12" fill="#FFE66D" />

        {/* Printful logo area */}
        <rect x="70" y="125" width="60" height="15" fill="white" stroke="#E5E7EB" strokeWidth="1" rx="2" />
        <text x="100" y="136" fontSize="8" textAnchor="middle" fill="#2C3E50" fontWeight="bold">
          PRINTFUL
        </text>
      </svg>
    ),
    publish: (
      <svg viewBox="0 0 200 200" className="h-32 w-32">
        {/* Browser window */}
        <rect x="40" y="50" width="120" height="100" fill="white" stroke="#E5E7EB" strokeWidth="2" rx="4" />
        <circle cx="50" cy="60" r="3" fill="#FF6B6B" />
        <circle cx="60" cy="60" r="3" fill="#FFE66D" />
        <circle cx="70" cy="60" r="3" fill="#4ECDC4" />

        {/* Product card */}
        <rect x="60" y="80" width="80" height="50" fill="#F8F9FA" stroke="#E5E7EB" strokeWidth="1" rx="3" />

        {/* T-shirt in card */}
        <path
          d="M85 95 Q85 90 90 90 L95 90 Q100 90 100 95 L100 110 Q100 115 95 115 L90 115 Q85 115 85 110 Z"
          fill="#4ECDC4"
        />

        {/* Price tag */}
        <rect x="110" y="100" width="20" height="12" fill="#FF6B6B" rx="2" />
        <text x="120" y="108" fontSize="6" textAnchor="middle" fill="white" fontWeight="bold">
          $
        </text>
      </svg>
    ),
    billing: (
      <svg viewBox="0 0 200 200" className="h-32 w-32">
        {/* Browser window */}
        <rect x="35" y="45" width="130" height="110" fill="white" stroke="#E5E7EB" strokeWidth="2" rx="4" />
        <circle cx="45" cy="55" r="3" fill="#FF6B6B" />
        <circle cx="55" cy="55" r="3" fill="#FFE66D" />
        <circle cx="65" cy="55" r="3" fill="#4ECDC4" />

        {/* Printful logo in window */}
        <rect x="50" y="70" width="30" height="20" fill="#F8F9FA" stroke="#E5E7EB" strokeWidth="1" rx="2" />

        {/* Credit card */}
        <rect x="90" y="85" width="60" height="38" fill="#2C3E50" rx="4" />
        <rect x="90" y="90" width="60" height="8" fill="#FFE66D" />
        <rect x="95" y="105" width="20" height="3" fill="#95E1D3" rx="1" />
        <rect x="95" y="110" width="15" height="3" fill="#95E1D3" rx="1" />
        <circle cx="140" cy="115" r="6" fill="#FF6B6B" opacity="0.8" />
        <circle cx="145" cy="115" r="6" fill="#FFE66D" opacity="0.8" />

        {/* Form lines */}
        <rect x="50" y="100" width="30" height="3" fill="#E5E7EB" rx="1" />
        <rect x="50" y="110" width="25" height="3" fill="#E5E7EB" rx="1" />
        <rect x="50" y="120" width="28" height="3" fill="#E5E7EB" rx="1" />

        {/* Button */}
        <rect x="90" y="135" width="60" height="10" fill="#4ECDC4" rx="2" />
      </svg>
    ),
  }

  return illustrations[type as keyof typeof illustrations] || null
}
