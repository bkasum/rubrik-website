import { Menu } from "lucide-react"
import { mainMenu } from '@/config/menu'
import { Link, useLocation } from 'react-router-dom'
import { Button } from "@/components/ui/button"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
} from "@/components/ui/sidebar"
import { cn } from '@/lib/utils'

export function AppSidebar() {
    const location = useLocation()

    return (
        <SidebarProvider>
            <div className="flex items-center md:hidden">
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 data-[state=open]:bg-accent">
                            <Menu />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent
                        className="w-56 overflow-hidden rounded-lg p-0"
                        align="start">
                        <Sidebar collapsible="none" className="bg-transparent">
                            <SidebarContent>
                                {mainMenu.map((item, index) => (
                                    <SidebarGroup key={index}>
                                        {item.children ? (
                                            <>
                                                <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
                                                <SidebarGroupContent className="gap-0">
                                                    <SidebarMenu>
                                                        {item.children.map((child, childIndex) => (
                                                            <SidebarMenuItem key={childIndex}>
                                                                <SidebarMenuButton asChild>
                                                                    <Link
                                                                        to={child.url}
                                                                        className={cn(
                                                                            'cursor-pointer',
                                                                            child.url === location.pathname && 'bg-muted'
                                                                        )}>
                                                                        <span>{child.title}</span>
                                                                    </Link>
                                                                </SidebarMenuButton>
                                                            </SidebarMenuItem>
                                                        ))}
                                                    </SidebarMenu>
                                                </SidebarGroupContent>
                                            </>
                                        ) : (
                                            <SidebarGroupContent className="gap-0">
                                                <SidebarMenu>
                                                    <SidebarMenuItem>
                                                        <SidebarMenuButton asChild>
                                                            <Link
                                                                to={item.url!}
                                                                className={cn(
                                                                    'cursor-pointer',
                                                                    item.url === location.pathname && 'bg-muted'
                                                                )}>
                                                                <span>{item.title}</span>
                                                            </Link>
                                                        </SidebarMenuButton>
                                                    </SidebarMenuItem>
                                                </SidebarMenu>
                                            </SidebarGroupContent>
                                        )}
                                    </SidebarGroup>
                                ))}
                            </SidebarContent>
                        </Sidebar>
                    </PopoverContent>
                </Popover>
            </div>
        </SidebarProvider>
    )
}
