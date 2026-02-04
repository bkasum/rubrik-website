import { Link } from "react-router-dom"
import { ArrowUpRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeroSection2Props {
  tagline?: string
  heading?: string
  description?: string
  features?: string[]
  primaryButtonText?: string
  secondaryButtonText?: string
  imageUrl?: string
}

const defaultFeatures = [
  "Responsive design",
  "Customizable templates",
  "AI-powered insights"
]

export default function HeroSection2({
  tagline = "What's new · Just shipped v2.0",
  heading = "Your vision. Our Mission",
  description = "Follow with one or two sentences that expand on your value proposition and focus on key benefits.",
  features = defaultFeatures,
  primaryButtonText = "Get started",
  secondaryButtonText = "Learn more",
  imageUrl = "https://ui.shadcn.com/placeholder.svg"
}: HeroSection2Props) {
  return (
    <section className="flex flex-col items-center bg-background py-12 sm:py-16 lg:py-24">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-8 px-6 lg:flex-row lg:gap-16">
        <div className="flex w-full flex-col gap-8 lg:w-[584px]">
          <div className="flex flex-col gap-6">
            <Link
              to="#"
              className="inline-flex w-fit items-center justify-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 shadow-sm"
            >
              <div className="size-2 shrink-0 rounded-full bg-green-500" />
              <span className="text-sm font-medium leading-5">{tagline}</span>
              <ArrowUpRight className="size-4 shrink-0" />
            </Link>
            <h1 className="text-[40px] font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[60px] lg:leading-[60px] lg:tracking-[-0.025em]">
              {heading}
            </h1>
            <p className="text-base text-muted-foreground sm:text-lg sm:leading-8">
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="flex shrink-0 items-center">
                  <Check className="size-5 text-primary" />
                </div>
                <span className="text-base font-medium text-muted-foreground">
                  {feature}
                </span>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Button>{primaryButtonText}</Button>
            <Button variant="secondary">{secondaryButtonText}</Button>
          </div>
        </div>
        <div className="w-full lg:w-[584px]">
          <div className="aspect-[1/1.618] w-full overflow-hidden rounded-xl">
            <img
              src={imageUrl}
              alt="Hero image"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
