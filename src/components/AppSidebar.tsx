import { Calendar, Home, Inbox, Search } from "lucide-react"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "./ui/sidebar"
import Link from "next/link"

const links = [
 { label: "Dashboard", href: "/dashboard", icon: Home },
 { label: "Posts", href: "/posts", icon: Inbox },
 { label: "Categories", href: "/categories", icon: Calendar },
 { label: "Saved Posts", href: "/saved-posts", icon: Search }
]

export function AppSidebar() {
 return (
  <Sidebar>
   <SidebarContent>
    <SidebarGroup>
     <SidebarGroupLabel>Blog App</SidebarGroupLabel>
     <SidebarGroupContent>
      <SidebarMenu>
       {links.map((link) => (
        <SidebarMenuItem key={link.label}>
         <SidebarMenuButton asChild>
          <Link href={link.href}>
           <link.icon />
           <span>{link.label}</span>
          </Link>
         </SidebarMenuButton>
        </SidebarMenuItem>
       ))}
      </SidebarMenu>
     </SidebarGroupContent>
    </SidebarGroup>
   </SidebarContent>
  </Sidebar>
 )
}