"use client"

import { useState } from "react"
import { LayoutDashboard, LogOut, Search } from "lucide-react"
import { useIsMobile } from "@/hooks/use-mobile"
import { authClient } from "@/lib/auth-client"
import { getNameInitials } from "@/lib/formatters"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "./ui/navigation-menu"
import { GlobalSearchModal } from "./GlobalSearchModal"
import Link from "next/link"

export function Navbar({
 userName,
 userImage
}: {
 userName?: string
 userImage?: string
}) {
 const [isOpen, setIsOpen] = useState<boolean>(false)
 const isMobile = useIsMobile()

 return (
  <NavigationMenu viewport={isMobile} className="mx-auto max-w-full my-5">
   <div className="flex justify-between w-full container">
    <NavigationMenuList className="flex-wrap">
     <NavigationMenuItem>
      <NavigationMenuLink href={"/"}>Home</NavigationMenuLink>
     </NavigationMenuItem>
    </NavigationMenuList>
    <NavigationMenuList className="flex-wrap">
     <NavigationMenuItem className="hidden md:block">
      <div onClick={() => setIsOpen(true)} className="cursor-pointer mr-6">
       <Search />
      </div>
      <GlobalSearchModal isOpen={isOpen} setIsOpen={setIsOpen} />
     </NavigationMenuItem>
     <NavigationMenuItem className="hidden md:block">
      <NavigationMenuTrigger>
       <Avatar className="size-8 rounded-full">
        <AvatarImage src={userImage} alt={userName} className="rounded-full" />
        <AvatarFallback>{getNameInitials(userName!)}</AvatarFallback>
       </Avatar>
      </NavigationMenuTrigger>
      <NavigationMenuContent>
       <ul className="grid gap-4 w-[200px]">
        <li>
         <NavigationMenuLink asChild>
          <Link href={"/dashboard"} className="flex-row items-center gap-2">
           <LayoutDashboard />
           Dashboard
          </Link>
         </NavigationMenuLink>
         <NavigationMenuLink asChild>
          <div onClick={() => authClient.signOut()} className="flex-row items-center gap-2 cursor-pointer">
           <LogOut />
           Sign Out
          </div>
         </NavigationMenuLink>
        </li>
       </ul>
      </NavigationMenuContent>
     </NavigationMenuItem>
    </NavigationMenuList>
   </div>
  </NavigationMenu>
 )
}