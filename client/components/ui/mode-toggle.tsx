"use client"

import { Sun, Moon } from "lucide-react"
import { useTheme } from "next-themes"

import {
DropdownMenu,
DropdownMenuContent,
DropdownMenuItem,
DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function ModeToggle() {
const { setTheme } = useTheme()

return (
<DropdownMenu>
<DropdownMenuTrigger      className="relative inline-flex size-9 items-center justify-center rounded-md border border-input bg-background text-foreground transition-colors hover\:bg-accent hover\:text-accent-foreground focus-visible\:outline-none focus-visible\:ring-2 focus-visible\:ring-ring"      aria-label="Toggle theme"    >
<Sun className="size-5 scale-100 rotate-0 transition-all dark\:scale-0 dark:-rotate-90" />
<Moon className="absolute size-5 scale-0 rotate-90 transition-all dark\:scale-100 dark\:rotate-0" />
<span className="sr-only">Toggle theme</span> 
</DropdownMenuTrigger>

  <DropdownMenuContent align="end">
    <DropdownMenuItem onClick={() => setTheme("light")}>
      Light
    </DropdownMenuItem>
    <DropdownMenuItem onClick={() => setTheme("dark")}>
      Dark
    </DropdownMenuItem>
    <DropdownMenuItem onClick={() => setTheme("system")}>
      System
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>


)
}
