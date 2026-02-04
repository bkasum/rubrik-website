import { PageHeader } from "@/components/page-header";

export default function Tokens() {
  return (
    <div className="space-y-8 pb-8">
      <PageHeader title="Design Tokens" description="Visual reference for all design system tokens" />
      
      {/* Core Colors - Neutral */}
      <section>
        <h2 className="text-heading font-semibold mb-1">Core Colors</h2>
        <p className="text-muted-foreground mb-4 text-sm">
          Raw color values. These don't change between light and dark mode. Semantic tokens reference these.
        </p>
        
        <h3 className="text-base font-medium mb-2">Neutral Scale</h3>
        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2 mb-6">
          <CoreColor name="0" hex="#ffffff" />
          <CoreColor name="50" hex="#fafafa" />
          <CoreColor name="100" hex="#f5f5f5" />
          <CoreColor name="200" hex="#e5e5e5" />
          <CoreColor name="300" hex="#d4d4d4" />
          <CoreColor name="400" hex="#a3a3a3" />
          <CoreColor name="500" hex="#737373" />
          <CoreColor name="600" hex="#525252" />
          <CoreColor name="700" hex="#404040" />
          <CoreColor name="800" hex="#262626" />
          <CoreColor name="900" hex="#171717" />
          <CoreColor name="950" hex="#0a0a0a" />
        </div>

        <h3 className="text-base font-medium mb-2">Brand Scale <span className="text-sm font-normal text-muted-foreground">(base: #00E9E9)</span></h3>
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 mb-6">
          <CoreColor name="50" hex="#ecfeff" />
          <CoreColor name="100" hex="#cffafe" />
          <CoreColor name="200" hex="#a5f3fc" />
          <CoreColor name="300" hex="#67e8f9" />
          <CoreColor name="400" hex="#22d3ee" />
          <CoreColor name="500" hex="#00E9E9" />
          <CoreColor name="600" hex="#00c4c4" />
          <CoreColor name="700" hex="#009e9e" />
          <CoreColor name="800" hex="#007a7a" />
          <CoreColor name="900" hex="#005858" />
        </div>

        <h3 className="text-base font-medium mb-2">Feedback</h3>
        <div className="grid grid-cols-3 gap-2">
          <CoreColor name="success" hex="#22c55e" />
          <CoreColor name="warning" hex="#f59e0b" />
          <CoreColor name="error" hex="#ef4444" />
        </div>
      </section>

      {/* Semantic Colors */}
      <section>
        <h2 className="text-heading font-semibold mb-1">Semantic Colors</h2>
        <p className="text-muted-foreground mb-4 text-sm">
          Named by purpose, not appearance. These swap automatically in dark mode. Use these in your designs.
        </p>
        
        {/* Backgrounds */}
        <div className="mb-5">
          <h3 className="text-base font-medium mb-1">Backgrounds</h3>
          <p className="text-xs text-muted-foreground mb-3">Page and container fills</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <SemanticSwatch variable="--background" description="Main page background" />
            <SemanticSwatch variable="--background-secondary" description="Alternate sections" />
            <SemanticSwatch variable="--card" description="Cards, modals, dropdowns" />
            <SemanticSwatch variable="--muted" description="Disabled states, subtle fills" />
          </div>
        </div>

        {/* Text */}
        <div className="mb-5">
          <h3 className="text-base font-medium mb-1">Text</h3>
          <p className="text-xs text-muted-foreground mb-3">All text colors. "Foreground" = text that sits on a background.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <SemanticSwatch variable="--foreground" description="Headings, body text" />
            <SemanticSwatch variable="--muted-foreground" description="Descriptions, labels, hints" />
            <SemanticSwatch variable="--card-foreground" description="Text inside cards" />
            <SemanticSwatch variable="--popover-foreground" description="Text in popovers" />
          </div>
        </div>

        {/* Interactive */}
        <div className="mb-5">
          <h3 className="text-base font-medium mb-1">Interactive</h3>
          <p className="text-xs text-muted-foreground mb-3">Buttons and clickable elements. Each has a "-foreground" for its text.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <SemanticSwatch variable="--primary" description="Main buttons" />
            <SemanticSwatch variable="--primary-foreground" description="Text on primary" />
            <SemanticSwatch variable="--secondary" description="Secondary buttons" />
            <SemanticSwatch variable="--secondary-foreground" description="Text on secondary" />
            <SemanticSwatch variable="--accent" description="Highlights, hover states" />
            <SemanticSwatch variable="--accent-foreground" description="Text on accent" />
          </div>
        </div>

        {/* Borders & Inputs */}
        <div>
          <h3 className="text-base font-medium mb-1">Borders & Inputs</h3>
          <p className="text-xs text-muted-foreground mb-3">Dividers, outlines, and form fields</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <SemanticSwatch variable="--border" description="Default borders" />
            <SemanticSwatch variable="--border-subtle" description="Lighter dividers" />
            <SemanticSwatch variable="--input" description="Input field borders" />
            <SemanticSwatch variable="--ring" description="Focus rings" />
          </div>
        </div>
      </section>

      {/* Feedback Colors */}
      <section>
        <h2 className="text-heading font-semibold mb-1">Feedback Colors</h2>
        <p className="text-muted-foreground mb-4 text-sm">
          Communicate status. Success, warnings, and errors.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          <ColorSwatch name="success" variable="--success" />
          <ColorSwatch name="success-foreground" variable="--success-foreground" />
          <ColorSwatch name="warning" variable="--warning" />
          <ColorSwatch name="warning-foreground" variable="--warning-foreground" />
          <ColorSwatch name="error" variable="--error" />
          <ColorSwatch name="error-foreground" variable="--error-foreground" />
          <ColorSwatch name="destructive" variable="--destructive" />
        </div>
      </section>

      {/* Chart Colors */}
      <section>
        <h2 className="text-heading font-semibold mb-1">Chart Colors</h2>
        <p className="text-muted-foreground mb-4 text-sm">
          For data visualization. Designed to be distinguishable.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <ColorSwatch name="chart-1" variable="--chart-1" />
          <ColorSwatch name="chart-2" variable="--chart-2" />
          <ColorSwatch name="chart-3" variable="--chart-3" />
          <ColorSwatch name="chart-4" variable="--chart-4" />
          <ColorSwatch name="chart-5" variable="--chart-5" />
        </div>
      </section>

      {/* Sidebar Colors */}
      <section>
        <h2 className="text-heading font-semibold mb-1">Sidebar Colors</h2>
        <p className="text-muted-foreground mb-4 text-sm">
          Navigation-specific tokens. Allows sidebar to have its own color scheme.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          <ColorSwatch name="sidebar" variable="--sidebar" />
          <ColorSwatch name="sidebar-foreground" variable="--sidebar-foreground" />
          <ColorSwatch name="sidebar-primary" variable="--sidebar-primary" />
          <ColorSwatch name="sidebar-accent" variable="--sidebar-accent" />
          <ColorSwatch name="sidebar-border" variable="--sidebar-border" />
        </div>
      </section>

      {/* Typography Scale */}
      <section>
        <h2 className="text-heading font-semibold mb-1">Typography Scale</h2>
        <p className="text-muted-foreground mb-4 text-sm">
          Comparison of Tailwind's default type scale vs our custom responsive scale.
        </p>
        
        {/* Side-by-side live previews */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Tailwind Default - Live Preview */}
          <div className="bg-card p-4 rounded-lg border">
            <h3 className="text-sm font-semibold mb-4 text-muted-foreground">Tailwind Default (rem-based)</h3>
            <div className="space-y-3">
              <div className="border-b pb-2">
                <span className="text-xs text-muted-foreground font-mono block mb-1">text-xs · 12px</span>
                <span style={{ fontSize: '0.75rem' }}>The quick brown fox</span>
              </div>
              <div className="border-b pb-2">
                <span className="text-xs text-muted-foreground font-mono block mb-1">text-sm · 14px</span>
                <span style={{ fontSize: '0.875rem' }}>The quick brown fox</span>
              </div>
              <div className="border-b pb-2">
                <span className="text-xs text-muted-foreground font-mono block mb-1">text-base · 16px</span>
                <span style={{ fontSize: '1rem' }}>The quick brown fox</span>
              </div>
              <div className="border-b pb-2">
                <span className="text-xs text-muted-foreground font-mono block mb-1">text-lg · 18px</span>
                <span style={{ fontSize: '1.125rem' }}>The quick brown fox</span>
              </div>
              <div className="border-b pb-2">
                <span className="text-xs text-muted-foreground font-mono block mb-1">text-xl · 20px</span>
                <span style={{ fontSize: '1.25rem' }}>The quick brown fox</span>
              </div>
              <div className="border-b pb-2">
                <span className="text-xs text-muted-foreground font-mono block mb-1">text-2xl · 24px</span>
                <span style={{ fontSize: '1.5rem' }}>The quick brown fox</span>
              </div>
              <div className="border-b pb-2">
                <span className="text-xs text-muted-foreground font-mono block mb-1">text-3xl · 30px</span>
                <span style={{ fontSize: '1.875rem' }}>The quick brown fox</span>
              </div>
              <div>
                <span className="text-xs text-muted-foreground font-mono block mb-1">text-4xl · 36px</span>
                <span style={{ fontSize: '2.25rem' }}>The quick brown fox</span>
              </div>
            </div>
          </div>
          
          {/* Custom Scale - Live Preview */}
          <div className="bg-card p-4 rounded-lg border">
            <h3 className="text-sm font-semibold mb-1 text-muted-foreground">Custom Scale (responsive px)</h3>
            <p className="text-xs text-muted-foreground mb-4">Scales at 768px and 1200px breakpoints</p>
            <div className="space-y-3">
              <div className="border-b pb-2">
                <span className="text-xs text-muted-foreground font-mono block mb-1">--ds-text-xs · 12px</span>
                <span className="text-micro">The quick brown fox</span>
              </div>
              <div className="border-b pb-2">
                <span className="text-xs text-muted-foreground font-mono block mb-1">--ds-text-sm · 14px</span>
                <span className="text-caption">The quick brown fox</span>
              </div>
              <div className="border-b pb-2">
                <span className="text-xs text-muted-foreground font-mono block mb-1">--ds-text-base · 16px</span>
                <span className="text-body">The quick brown fox</span>
              </div>
              <div className="border-b pb-2">
                <span className="text-xs text-muted-foreground font-mono block mb-1">--ds-text-lg · 18→20px</span>
                <span className="text-body-lg">The quick brown fox</span>
              </div>
              <div className="border-b pb-2">
                <span className="text-xs text-muted-foreground font-mono block mb-1">--ds-text-xl · 24→28→32px</span>
                <span className="text-title">The quick brown fox</span>
              </div>
              <div className="border-b pb-2">
                <span className="text-xs text-muted-foreground font-mono block mb-1">--ds-text-2xl · 32→40→48px</span>
                <span className="text-heading">The quick brown fox</span>
              </div>
              <div>
                <span className="text-xs text-muted-foreground font-mono block mb-1">--ds-text-3xl · 40→48→56px</span>
                <span className="text-display">The quick brown fox</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Font Weights */}
      <section>
        <h2 className="text-heading font-semibold mb-1">Font Weights</h2>
        <p className="text-muted-foreground mb-4 text-sm">
          Four weights. Bold for headings, semibold for subheads, medium for emphasis, normal for body.
        </p>
        <div className="space-y-3 bg-card p-4 rounded-lg border">
          <div className="flex items-baseline gap-4">
            <span className="w-24 text-sm text-muted-foreground">700 bold</span>
            <span className="text-xl" style={{ fontWeight: 700 }}>The quick brown fox jumps</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="w-24 text-sm text-muted-foreground">600 semibold</span>
            <span className="text-xl" style={{ fontWeight: 600 }}>The quick brown fox jumps</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="w-24 text-sm text-muted-foreground">500 medium</span>
            <span className="text-xl" style={{ fontWeight: 500 }}>The quick brown fox jumps</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="w-24 text-sm text-muted-foreground">400 normal</span>
            <span className="text-xl" style={{ fontWeight: 400 }}>The quick brown fox jumps</span>
          </div>
        </div>
      </section>

      {/* Spacing Scale */}
      <section>
        <h2 className="text-heading font-semibold mb-1">Spacing Scale</h2>
        <p className="text-muted-foreground mb-4 text-sm">
          Comparison of Tailwind's default spacing vs our custom 8px-based scale.
        </p>
        
        {/* Side-by-side comparison */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Tailwind Default */}
          <div className="bg-card p-4 rounded-lg border">
            <h3 className="text-sm font-semibold mb-3 text-muted-foreground">Tailwind Default (4px base)</h3>
            <p className="text-xs text-muted-foreground mb-3">Use h-*, w-*, p-*, m-*, gap-* utilities</p>
            <div className="space-y-2">
              <SpacingSample name="1" value="4px" />
              <SpacingSample name="2" value="8px" />
              <SpacingSample name="3" value="12px" />
              <SpacingSample name="4" value="16px" />
              <SpacingSample name="5" value="20px" />
              <SpacingSample name="6" value="24px" />
              <SpacingSample name="7" value="28px" />
              <SpacingSample name="8" value="32px" />
              <SpacingSample name="10" value="40px" />
              <SpacingSample name="12" value="48px" />
            </div>
          </div>
          
          {/* Custom Scale */}
          <div className="bg-card p-4 rounded-lg border">
            <h3 className="text-sm font-semibold mb-3 text-muted-foreground">Custom Scale (8px base)</h3>
            <p className="text-xs text-muted-foreground mb-3">Use var(--ds-space-*) in custom CSS</p>
            <div className="space-y-2">
              <SpacingSample name="--ds-space-1" value="4px" />
              <SpacingSample name="--ds-space-2" value="8px" />
              <SpacingSample name="--ds-space-3" value="16px" />
              <SpacingSample name="--ds-space-4" value="24px" />
              <SpacingSample name="--ds-space-5" value="32px" />
              <SpacingSample name="--ds-space-6" value="48px" />
              <SpacingSample name="--ds-space-7" value="64px" />
              <SpacingSample name="--ds-space-8" value="96px" />
            </div>
          </div>
        </div>
      </section>

      {/* Border Radius */}
      <section>
        <h2 className="text-heading font-semibold mb-1">Border Radius</h2>
        <p className="text-muted-foreground mb-4 text-sm">
          Corner rounding. From subtle to fully round.
        </p>
        <div className="flex flex-wrap gap-4 bg-card p-4 rounded-lg border">
          <RadiusSample name="sm" value="4px" className="rounded-sm" />
          <RadiusSample name="md" value="6px" className="rounded-md" />
          <RadiusSample name="lg" value="8px" className="rounded-lg" />
          <RadiusSample name="xl" value="12px" className="rounded-xl" />
          <RadiusSample name="full" value="9999px" className="rounded-full" />
        </div>
      </section>

      {/* Breakpoints */}
      <section>
        <h2 className="text-heading font-semibold mb-1">Breakpoints</h2>
        <p className="text-muted-foreground mb-4 text-sm">
          Three breakpoints. Mobile-first: start small, add styles as screen grows.
        </p>
        <div className="bg-card p-4 rounded-lg border">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b">
                <th className="pb-2 text-sm font-medium text-muted-foreground">Name</th>
                <th className="pb-2 text-sm font-medium text-muted-foreground">Min Width</th>
                <th className="pb-2 text-sm font-medium text-muted-foreground">CSS</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b">
                <td className="py-2 font-medium">Mobile</td>
                <td className="py-2 text-muted-foreground">0px</td>
                <td className="py-2 font-mono text-xs">Default styles</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 font-medium">Tablet (sm)</td>
                <td className="py-2 text-muted-foreground">768px</td>
                <td className="py-2 font-mono text-xs">@media (min-width: 768px)</td>
              </tr>
              <tr>
                <td className="py-2 font-medium">Desktop (lg)</td>
                <td className="py-2 text-muted-foreground">1200px</td>
                <td className="py-2 font-mono text-xs">@media (min-width: 1200px)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Current Breakpoint Indicator */}
      <section>
        <h2 className="text-heading font-semibold mb-1">Current Viewport</h2>
        <p className="text-muted-foreground mb-4 text-sm">
          Resize your browser to see which breakpoint is active.
        </p>
        <div className="bg-card p-4 rounded-lg border">
          <div className="flex gap-3">
            <span className="px-3 py-1.5 bg-primary text-primary-foreground rounded-md font-medium text-sm sm:bg-muted sm:text-muted-foreground">
              Mobile
            </span>
            <span className="px-3 py-1.5 bg-muted text-muted-foreground rounded-md font-medium text-sm sm:bg-primary sm:text-primary-foreground lg:bg-muted lg:text-muted-foreground">
              Tablet
            </span>
            <span className="px-3 py-1.5 bg-muted text-muted-foreground rounded-md font-medium text-sm lg:bg-primary lg:text-primary-foreground">
              Desktop
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

// Core Color Component (shows hex value)
function CoreColor({ name, hex }: { name: string; hex: string }) {
  const lightColors = ["#ffffff", "#fafafa", "#f5f5f5", "#e5e5e5", "#ecfeff", "#cffafe", "#a5f3fc", "#d4d4d4"];
  const isLight = lightColors.includes(hex.toLowerCase()) || lightColors.includes(hex);
  return (
    <div className="flex flex-col">
      <div 
        className={`h-12 rounded-md ${isLight ? 'border' : ''}`}
        style={{ backgroundColor: hex }}
      />
      <span className="text-xs font-medium mt-1">{name}</span>
      <span className="text-[10px] text-muted-foreground font-mono">{hex}</span>
    </div>
  );
}

// Semantic Swatch Component (shows variable + description, no redundant name)
function SemanticSwatch({ variable, description }: { variable: string; description: string }) {
  const lightVars = ["--background", "--background-secondary", "--card", "--muted", "--secondary", "--accent", "--border", "--border-subtle", "--input"];
  const isLight = lightVars.includes(variable);
  return (
    <div className="flex flex-col">
      <div 
        className={`h-12 rounded-md ${isLight ? 'border' : ''}`}
        style={{ backgroundColor: `var(${variable})` }}
      />
      <span className="text-xs font-medium mt-1">{variable}</span>
      <span className="text-[10px] text-muted-foreground">{description}</span>
    </div>
  );
}

// Color Swatch Component (for feedback/chart colors that need a readable name)
function ColorSwatch({ name, variable }: { name: string; variable: string }) {
  const lightVars = ["--success-foreground", "--warning-foreground", "--error-foreground"];
  const isLight = lightVars.includes(variable);
  return (
    <div className="flex flex-col">
      <div 
        className={`h-12 rounded-md ${isLight ? 'border' : ''}`}
        style={{ backgroundColor: `var(${variable})` }}
      />
      <span className="text-xs font-medium mt-1">{name}</span>
      <span className="text-[10px] text-muted-foreground font-mono">{variable}</span>
    </div>
  );
}

// Spacing Sample Component
function SpacingSample({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="w-20 text-sm font-medium">{name}</span>
      <span className="w-12 text-xs text-muted-foreground">{value}</span>
      <div 
        className="h-4 bg-primary rounded"
        style={{ width: value }}
      />
    </div>
  );
}

// Radius Sample Component
function RadiusSample({ name, value, className }: { name: string; value: string; className: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`w-16 h-16 bg-primary ${className}`} />
      <span className="text-sm font-medium">{name}</span>
      <span className="text-xs text-muted-foreground">{value}</span>
    </div>
  );
}
