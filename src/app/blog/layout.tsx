import { ReactNode } from "react"
import { authSession } from "@/lib/auth-utils"
import { Navbar } from "@/components/Navbar"

export default async function BlogLayout({
 children
}: {
 children: ReactNode
}) {
 const session = await authSession()

 return (
  <>
   <div className="relative w-full">
    <Navbar userName={session?.user.name} userImage={session?.user.image as string} />
    {children}
   </div>
  </>
 )
}