"use client"

import { Category, User } from "@prisma/client"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import Image from "next/image"

interface DashboardCategoriesProps {
 categories: (Category & { user: User })[]
}

export function DashboardCategories({ categories }: DashboardCategoriesProps) {
 return (
  <Card>
   <CardHeader>
    <CardTitle>Latest categories</CardTitle>
   </CardHeader>
   <CardContent className="flex flex-col gap-6">
    {categories.map((category) => (
     <div key={category.id} className="flex items-center gap-6 p-4 rounded-lg shadow-sm">
      <p className="font-medium">{category.name}</p>
      <div className="flex items-center gap-1">
       <div className="size-8 relative rounded-full shadow-lg">
        <Image
         src={category.user?.image ?? ""}
         alt={category.user?.name}
         fill
         className="rounded-full shadow-lg"
        />
       </div>
       <p className="font-medium">{category.user?.name}</p>
      </div>
     </div>
    ))}
   </CardContent>
  </Card>
 )
}