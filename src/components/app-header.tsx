import { Link, NavLink, useLocation } from 'react-router-dom'
import { mainMenu } from '@/config/menu'
import { cn } from '@/lib/utils'
import { AppLogo } from './app-logo'
import { AppSidebar } from './app-sidebar'
import { ModeToggle } from './mode-toggle'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ChevronDown } from 'lucide-react'

export function AppHeader() {
    const location = useLocation()

    return (
        <header className="bg-background sticky top-0 z-50 border-b">
            <div className="w-full max-w-7xl mx-auto flex items-center gap-2 h-14 px-4 md:px-8">
                <div className='flex items-center gap-2 md:gap-0'>
                    <AppSidebar />
                    <Link to="/">
                        <AppLogo />
                    </Link>
                </div>

                <div className='ml-4 flex-1 flex items-center justify-between'>
                    <nav className="hidden md:flex gap-1">
                        {mainMenu.map((item, index) => {
                            // Dropdown menu for items with children
                            if (item.children) {
                                const isActiveGroup = item.children.some(
                                    child => location.pathname === child.url
                                )
                                return (
                                    <DropdownMenu key={index}>
                                        <DropdownMenuTrigger
                                            className={cn(
                                                "flex items-center gap-1 overflow-hidden rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground outline-none",
                                                isActiveGroup ? "text-foreground bg-accent" : "text-foreground/70"
                                            )}
                                        >
                                            {item.title}
                                            <ChevronDown className="h-4 w-4" />
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="start">
                                            {item.children.map((child, childIndex) => (
                                                <DropdownMenuItem key={childIndex} asChild>
                                                    <NavLink
                                                        to={child.url}
                                                        className={({ isActive }) => cn(
                                                            "w-full cursor-pointer",
                                                            isActive && "bg-accent"
                                                        )}
                                                    >
                                                        {child.title}
                                                    </NavLink>
                                                </DropdownMenuItem>
                                            ))}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                )
                            }

                            // Simple link for items without children
                            return (
                                <NavLink
                                    key={index}
                                    to={item.url!}
                                    className={({ isActive }) => cn(
                                        "flex items-center gap-2 overflow-hidden rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                                        isActive ? "text-foreground bg-accent" : "text-foreground/70"
                                    )}>
                                    {item.title}
                                </NavLink>
                            )
                        })}
                    </nav>
                    <ModeToggle />
                </div>
            </div>
        </header>
    )
}
