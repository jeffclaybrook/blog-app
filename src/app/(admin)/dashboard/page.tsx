import { Rocket } from "lucide-react"
import { getCategoriesWithUser } from "@/actions/categories"
import { getPostsByUser } from "@/actions/posts"
import { authSession, requireAuth } from "@/lib/auth-utils"
import { DashboardCard } from "@/components/DashboardCard"
import { DashboardCategories } from "@/components/DashboardCategories"
import { DashboardChart } from "@/components/DashboardChart"
import Link from "next/link"

export default async function Dashboard() {
 await requireAuth()

 const session = await authSession()
 const posts = await getPostsByUser()
 const categories = await getCategoriesWithUser()
 const totalViews = posts.reduce((acc, item) => acc + item.views!, 0)

 return (
  <div className="flex flex-col flex-1">
   <div className="flex flex-col gap-6 flex-wrap w-full p-14 px-6">
    <Link
     href={"/"}
     target="_blank"
     className="flex items-center gap-2 text-blue-600 font-medium"
    >
     <span>Visit public site</span>
     <Rocket />
    </Link>
    <h1 className="text-2xl font-semibold">Hi, {session?.user.name}</h1>
   </div>
   <div className="flex flex-col gap-2 flex-1 container">
    <div className="flex flex-col gap-4 md:gap-6 py-4 md:py-6">
     <DashboardCard
      totalPosts={posts.length}
      totalCategories={categories.length}
      totalViews={totalViews}
     />
    </div>
    <div className="px-4 md:px-6">
     <div className="grid md:grid-cols-2 gap-5 w-full">
      <DashboardChart data={posts} />
      <DashboardCategories categories={categories} />
     </div>
    </div>
   </div>
  </div>
 )
}