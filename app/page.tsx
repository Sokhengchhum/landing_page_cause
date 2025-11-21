import { DashboardLayout } from "@/components/dashboard-layout"
import { StepCard } from "@/components/step-card"
import { PromoBanner } from "@/components/promo-banner"
import { DiscountTimer } from "@/components/discount-timer"
import { ContentCard } from "@/components/content-card"
import { DashboardFooter } from "@/components/dashboard-footer"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="mb-12 text-center text-3xl font-bold text-foreground lg:text-4xl">
          Welcome to your Printful dashboard. Let's get started:
        </h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StepCard
            step={1}
            title="Design your product"
            description="You'll simply add any design to one of our hundreds of premium-quality products."
            duration="~ 25 minutes"
            illustration="design"
            buttonVariant="primary"
          />
          <StepCard
            step={2}
            title="Connect your store"
            description="You'll easily connect your ecommerce platform to Printful in only a few clicks."
            duration="~ 10 minutes"
            illustration="store"
            buttonVariant="secondary"
          />
          <StepCard
            step={3}
            title="Publish products to store"
            description="You'll give your product some context with a title, description, and price."
            duration="~ 15 minutes"
            illustration="publish"
            buttonVariant="secondary"
          />
          <StepCard
            step={4}
            title="Set up billing"
            description="You'll input your billing information to cover the fulfillment fee each time you sell a product."
            duration="~ 5 minutes"
            illustration="billing"
            buttonVariant="secondary"
          />
        </div>

        <div className="mt-12">
          <PromoBanner />
        </div>

        <div className="mt-12">
          <DiscountTimer />
        </div>

        <div className="mt-12">
          <ContentCard />
        </div>
      </div>

      <DashboardFooter />
    </DashboardLayout>
  )
}
