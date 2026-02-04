import { useTheme } from '@/contexts/ThemeContext'
import { Moon, Sun } from 'lucide-react'
import { Button } from "@/components/ui/button"

export function ModeToggle() {
  const { theme, setTheme } = useTheme()

  const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)

  return (
    <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
      <Button
        variant={!isDark ? "default" : "ghost"}
        size="sm"
        className="h-7 px-3 text-xs gap-1.5"
        onClick={() => setTheme("light")}
      >
        <Sun className="h-3.5 w-3.5" />
        Light
      </Button>
      <Button
        variant={isDark ? "default" : "ghost"}
        size="sm"
        className="h-7 px-3 text-xs gap-1.5"
        onClick={() => setTheme("dark")}
      >
        <Moon className="h-3.5 w-3.5" />
        Dark
      </Button>
    </div>
  )
}
