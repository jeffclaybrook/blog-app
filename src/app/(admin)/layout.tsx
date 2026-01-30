import { ReactNode } from "react"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/AppSidebar"

export default function AdminLayout({
 children
}: {
 children: ReactNode
}) {
 return (
  <SidebarProvider>
   <AppSidebar />
   <div className="p-6 w-full">{children}</div>
  </SidebarProvider>
 )
}