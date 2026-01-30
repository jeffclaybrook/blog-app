import { Combine } from "lucide-react"
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card"

interface DashboardCardProps {
 totalCategories: number
 totalPosts: number
 totalViews: number
}

export function DashboardCard({
 totalCategories,
 totalPosts,
 totalViews
}: DashboardCardProps) {
 return (
  <div className="grid md:grid-cols-3 gap-4 w-full px-6">
   <Card className="flex flex-col items-center justify-center min-h-36 shadow-lg">
    <CardHeader className="flex flex-col w-full">
     <div className="flex justify-between w-full">
      <CardDescription className="text-lg font-medium">Total number of categories</CardDescription>
      <Combine />
     </div>
     <CardTitle className="text-2xl">{totalCategories}</CardTitle>
    </CardHeader>
   </Card>
   <Card className="flex flex-col items-center justify-center min-h-36 shadow-lg">
    <CardHeader className="flex flex-col w-full">
     <div className="flex justify-between w-full">
      <CardDescription className="text-lg font-medium">Total number of posts</CardDescription>
      <Combine />
     </div>
     <CardTitle className="text-2xl">{totalPosts}</CardTitle>
    </CardHeader>
   </Card>
   <Card className="flex flex-col items-center justify-center min-h-36 shadow-lg">
    <CardHeader className="flex flex-col w-full">
     <div className="flex justify-between w-full">
      <CardDescription className="text-lg font-medium">Total number of views</CardDescription>
      <Combine />
     </div>
     <CardTitle className="text-2xl">{totalViews}</CardTitle>
    </CardHeader>
   </Card>
  </div>
 )
}