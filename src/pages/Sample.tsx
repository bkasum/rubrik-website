import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowRight, 
  Shield, 
  Clock, 
  CheckCircle, 
  Play,
  Building2,
  Briefcase,
  Globe,
  Server,
  Cpu,
  Database,
  Zap
} from "lucide-react";

export default function Sample() {
    return (
    <div>
      <HeroSection />
      <LogoBar />
      <FeaturesSection />
      <ROISection />
      <DeploySection />
      <TestimonialsSection />
      <NextStepSection />
      <Footer />
    </div>
  );
}

/* ==========================================================================
   HERO SECTION
   ========================================================================== */
function HeroSection() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center relative z-10">
        {/* IDC Badge */}
        <div className="flex justify-center mb-4">
          <Badge variant="secondary" className="gap-2 px-3 py-1">
            <span className="font-semibold">@IDC</span>
            <span className="text-muted-foreground">Ranked #1 for Cyber Recovery</span>
          </Badge>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 tracking-tight text-foreground">
          The Global Leader<br />Cyber Resilience.
        </h1>
        
        {/* Subheadline */}
        <p className="text-lg text-muted-foreground mb-8">
          Recover from ransomware in hours, not days.
        </p>

        {/* CTA Button */}
        <Button size="lg" className="gap-2">
          Get Started <ArrowRight className="h-4 w-4" />
        </Button>

        {/* Product Placeholder */}
        <div className="mt-12 max-w-3xl mx-auto">
          <div className="bg-card rounded-xl border shadow-lg h-[300px] flex items-center justify-center">
            <p className="text-sm text-muted-foreground">Product Placeholder image goes here</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   LOGO BAR - Animated Marquee
   ========================================================================== */
function LogoBar() {
  const icons = [
    { Icon: Building2, label: "Enterprise" },
    { Icon: Briefcase, label: "Business" },
    { Icon: Globe, label: "Global" },
    { Icon: Server, label: "Server" },
    { Icon: Cpu, label: "Tech" },
    { Icon: Database, label: "Data" },
    { Icon: Zap, label: "Fast" },
  ];
  
  return (
    <section className="py-6 border-y bg-background overflow-hidden">
      {/* Trust Statement - Static */}
      <p className="text-center text-sm text-muted-foreground mb-4">
        Trusted by more than 6,000 leading organizations
      </p>
      
      {/* Animated Logo Marquee */}
      <div className="flex animate-marquee">
        {/* Double the icons for seamless loop */}
        {[...icons, ...icons].map((item, i) => (
          <div key={i} className="flex items-center gap-2 mx-8 shrink-0">
            <item.Icon className="h-5 w-5 text-muted-foreground opacity-60" />
            <span className="text-sm font-medium text-muted-foreground opacity-60">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ==========================================================================
   FEATURES SECTION
   ========================================================================== */
function FeaturesSection() {
  const features = [
    {
      label: "Threat Detection",
      title: "AI-powered threat detection catches attacks in minutes.",
      icon: Shield,
    },
    {
      label: "Recovery Speed", 
      title: "Restore critical systems in hours with 100% data integrity.",
      icon: Clock,
    },
    {
      label: "Compliance",
      title: "SOC 2, HIPAA, PCI-DSS Compliant Out Of The Box.",
      icon: CheckCircle,
    },
  ];

  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">Built-In Capabilities</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Detection. Recovery.<br />Confidence.
          </h2>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <Card key={i} className="text-center flex flex-col p-4">
              <div className="pb-2">
                <Badge variant="secondary" className="w-fit mx-auto mb-3">
                  {feature.label}
                </Badge>
                <p className="text-base font-medium leading-snug">
                  {feature.title}
                </p>
              </div>
              <div className="flex-1 flex flex-col justify-end pt-4">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
                  <feature.icon className="h-6 w-6 text-foreground" />
                </div>
                <a href="#" className="text-sm font-medium text-foreground hover:underline inline-flex items-center justify-center gap-1">
                  Learn more <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   ROI SECTION
   ========================================================================== */
function ROISection() {
  return (
    <section className="py-16 sm:py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">ROI & Pricing</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold">
            82:1 ROI in Year One
          </h2>
        </div>

        {/* Stat Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Card 1 */}
          <Card className="p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <span className="text-foreground text-sm font-bold">$</span>
              </div>
            </div>
            <div className="text-4xl font-bold mb-2">$100m</div>
            <p className="text-muted-foreground mb-3">Recovered Lost without Rubrik</p>
            <a href="#" className="text-sm font-medium text-foreground hover:underline inline-flex items-center gap-1">
              See Pricing & ROI <ArrowRight className="h-3 w-3" />
            </a>
          </Card>

          {/* Card 2 */}
          <Card className="p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <Clock className="h-4 w-4 text-foreground" />
              </div>
            </div>
            <div className="text-4xl font-bold mb-2">2-4 weeks</div>
            <p className="text-muted-foreground mb-3">Deployment: 2-4 weeks | 3 Year 80 IT ROI</p>
            <a href="#" className="text-sm font-medium text-foreground hover:underline inline-flex items-center gap-1">
              Get Pricing & ROI <ArrowRight className="h-3 w-3" />
            </a>
          </Card>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   DEPLOY SECTION - Tabbed
   ========================================================================== */
function DeploySection() {
  return (
    <section className="py-16 sm:py-20 min-h-[600px]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <Tabs defaultValue="deployment" className="w-full">
          <TabsList className="w-full justify-start mb-8">
            <TabsTrigger value="deployment">
              Deployment Options
            </TabsTrigger>
            <TabsTrigger value="integrations">
              Integrations & Compatibility
            </TabsTrigger>
            <TabsTrigger value="security">
              Security & Compliance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="deployment">
            <DeploymentContent />
          </TabsContent>
          
          <TabsContent value="integrations">
            <IntegrationsContent />
          </TabsContent>
          
          <TabsContent value="security">
            <SecurityContent />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

function DeploymentContent() {
  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h3 className="text-3xl font-bold mb-4">
          Deploy Anywhere.<br />Weeks, Not Months.
        </h3>
        
        <div className="space-y-3">
          <p className="font-medium">
            <span className="text-foreground">Hybrid & Multi-Cloud</span> — AWS, Azure, GCP. No lock-in.
          </p>
          <p className="font-medium">
            <span className="text-foreground">Minimal Overhead</span> — Agent or agentless. 500+ integrations.
          </p>
          <p className="font-medium">
            <span className="text-foreground">Scale Easily</span> — Manage petabytes from one console.
          </p>
        </div>

        <a href="#" className="mt-6 text-sm font-medium text-foreground hover:underline inline-flex items-center gap-1">
          View Tech Docs <ArrowRight className="h-3 w-3" />
        </a>
      </div>

      <div className="bg-muted rounded-2xl p-8 h-96 flex items-center justify-center">
        <p className="text-muted-foreground">Placeholder image</p>
      </div>
    </div>
  );
}

function IntegrationsContent() {
  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h3 className="text-3xl font-bold mb-4">
          500+ Integrations.<br />Zero Friction.
        </h3>
        <div className="space-y-3">
          <p className="font-medium">
            <span className="text-foreground">Cloud Native</span> — Native integrations with AWS, Azure, GCP.
          </p>
          <p className="font-medium">
            <span className="text-foreground">Enterprise Apps</span> — SAP, Oracle, Microsoft 365, Salesforce.
          </p>
          <p className="font-medium">
            <span className="text-foreground">DevOps Ready</span> — Kubernetes, VMware, containers.
          </p>
        </div>
        <a href="#" className="mt-6 text-sm font-medium text-foreground hover:underline inline-flex items-center gap-1">
          View All Integrations <ArrowRight className="h-3 w-3" />
        </a>
      </div>
      <div className="bg-muted rounded-2xl p-8 h-96 flex items-center justify-center">
        <p className="text-muted-foreground">Placeholder image</p>
      </div>
    </div>
  );
}

function SecurityContent() {
  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h3 className="text-3xl font-bold mb-4">
          Enterprise Security.<br />Built In.
        </h3>
        <div className="space-y-3">
          <p className="font-medium">
            <span className="text-foreground">Zero Trust</span> — End-to-end encryption, MFA, RBAC.
          </p>
          <p className="font-medium">
            <span className="text-foreground">Compliance</span> — SOC 2, HIPAA, PCI-DSS, GDPR.
          </p>
          <p className="font-medium">
            <span className="text-foreground">Air-Gapped</span> — Immutable backups, ransomware protection.
          </p>
        </div>
        <a href="#" className="mt-6 text-sm font-medium text-foreground hover:underline inline-flex items-center gap-1">
          View Security Docs <ArrowRight className="h-3 w-3" />
        </a>
      </div>
      <div className="bg-muted rounded-2xl p-8 h-96 flex items-center justify-center">
        <p className="text-muted-foreground">Placeholder image</p>
      </div>
    </div>
  );
}

/* ==========================================================================
   TESTIMONIALS SECTION - Horizontal Scroll
   ========================================================================== */
function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-20 bg-muted">
      <div className="px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-8">
          <Badge variant="outline" className="mb-4">Testimonials</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            Trusted by 6,100+<br />Leading Organizations
          </h2>
          <p className="text-muted-foreground">
            See how Rubrik has transformed intelligence and IT management.
          </p>
        </div>
      </div>

      {/* Horizontal Scroll Cards */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-4 px-4 md:px-8 pb-4" style={{ width: 'max-content' }}>
          {/* Video Testimonial Card 1 */}
          <Card 
            className="w-80 shrink-0 aspect-[16/9] bg-cover bg-center relative"
            style={{ backgroundImage: 'url(/testimonials/thumbnail-2.png)' }}
          >
            <div className="absolute bottom-3 right-3">
              <div className="w-10 h-10 rounded-full bg-background/90 flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform">
                <Play className="h-4 w-4 text-foreground ml-0.5" />
              </div>
            </div>
          </Card>

          {/* Stat Card */}
          <Card className="w-80 shrink-0 p-6 flex flex-col justify-center aspect-[16/9]">
            <div className="text-3xl font-bold text-foreground mb-2">100% Recovery</div>
            <p className="text-sm text-muted-foreground mb-3">
              Complete data recovery in under 4 hours.
            </p>
            <a href="#" className="text-sm font-medium text-foreground hover:underline inline-flex items-center gap-1">
              View Case Study <ArrowRight className="h-3 w-3" />
            </a>
          </Card>

          {/* Video Testimonial Card 2 */}
          <Card 
            className="w-80 shrink-0 aspect-[16/9] bg-cover bg-center relative"
            style={{ backgroundImage: 'url(/testimonials/thumbnail-1.png)' }}
          >
            <div className="absolute bottom-3 right-3">
              <div className="w-10 h-10 rounded-full bg-background/90 flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform">
                <Play className="h-4 w-4 text-foreground ml-0.5" />
              </div>
            </div>
          </Card>

          {/* Stat Card */}
          <Card className="w-80 shrink-0 p-6 flex flex-col justify-center aspect-[16/9]">
            <div className="text-3xl font-bold text-foreground mb-2">50% Faster</div>
            <p className="text-sm text-muted-foreground mb-3">
              Reduced backup windows by half.
            </p>
            <a href="#" className="text-sm font-medium text-foreground hover:underline inline-flex items-center gap-1">
              View Case Study <ArrowRight className="h-3 w-3" />
            </a>
          </Card>

          {/* Video Testimonial Card 3 */}
          <Card 
            className="w-80 shrink-0 aspect-[16/9] bg-cover bg-center relative"
            style={{ backgroundImage: 'url(/testimonials/thumbnail-2.png)' }}
          >
            <div className="absolute bottom-3 right-3">
              <div className="w-10 h-10 rounded-full bg-background/90 flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform">
                <Play className="h-4 w-4 text-foreground ml-0.5" />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   NEXT STEP SECTION - Horizontal Layout
   ========================================================================== */
function NextStepSection() {
  const steps = [
    {
      audience: "For CISOs",
      title: "Quick Demo",
      subtitle: "(5 Min)",
      cta: "Schedule",
    },
    {
      audience: "For CFOs",
      title: "Pricing &",
      subtitle: "ROI",
      cta: "View Plans",
    },
    {
      audience: "For IT Leaders",
      title: "Tech Consult",
      subtitle: "(30 Min)",
      cta: "Book Call",
    },
  ];

  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold">
            What's Your Next Step?
          </h2>
        </div>

        {/* Horizontal CTA Cards */}
        <div className="flex flex-col sm:flex-row gap-3">
          {steps.map((step, i) => (
            <Card key={i} className="flex-1 p-4 bg-secondary border-border">
              <p className="text-xs font-medium text-muted-foreground mb-2">
                {step.audience}
              </p>
              <div className="flex items-baseline gap-1 mb-3">
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-xl font-bold text-muted-foreground">{step.subtitle}</p>
              </div>
              <a href="#" className="text-sm font-medium text-foreground hover:underline inline-flex items-center gap-1">
                {step.cta} <ArrowRight className="h-3 w-3" />
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   FOOTER
   ========================================================================== */
function Footer() {
  const columns = [
    {
      title: "Products",
      featured: { label: "Secondary Title", href: "#" },
      links: ["Lorem", "Ipsum Dolor", "Sit Amet", "Lorem", "Ipsum Dolor", "Sit Amet"],
    },
    {
      title: "Solutions",
      featured: { label: "Secondary Title", href: "#" },
      links: ["Lorem", "Ipsum Dolor", "Sit Amet", "Lorem", "Ipsum Dolor", "Sit Amet"],
    },
    {
      title: "Resources",
      featured: { label: "Secondary Title", href: "#" },
      links: ["Lorem", "Ipsum Dolor", "Sit Amet", "Lorem", "Ipsum Dolor", "Sit Amet"],
    },
    {
      title: "About",
      featured: { label: "Secondary Title", href: "#" },
      links: ["Lorem", "Ipsum Dolor", "Sit Amet", "Lorem", "Ipsum Dolor", "Sit Amet"],
    },
  ];

  return (
    <footer className="py-12 border-t">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {columns.map((col, i) => (
            <div key={i}>
              <h4 className="text-sm font-semibold mb-4">{col.title}</h4>
              
              {/* Featured Link */}
              <a href={col.featured.href} className="text-sm font-medium mb-4 block hover:underline">
                {col.featured.label}
              </a>
              
              {/* Links */}
              <ul className="space-y-2">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Button */}
        <div className="flex justify-end mb-8">
          <Button variant="outline" size="sm">Contact Us</Button>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold">rubrik</div>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © 2026 Rubrik Inc.
          </p>

          {/* Social & Legal */}
          <div className="flex items-center gap-6">
            {/* Social Icons Placeholder */}
            <div className="flex gap-3">
              <div className="w-5 h-5 bg-muted rounded" />
              <div className="w-5 h-5 bg-muted rounded" />
              <div className="w-5 h-5 bg-muted rounded" />
              <div className="w-5 h-5 bg-muted rounded" />
            </div>
            
            {/* Legal Links */}
            <div className="flex gap-4 text-xs text-muted-foreground">
              <a href="#" className="hover:text-foreground">Privacy Policy</a>
              <a href="#" className="hover:text-foreground">Terms of Service</a>
              <a href="#" className="hover:text-foreground">Legal Center</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
