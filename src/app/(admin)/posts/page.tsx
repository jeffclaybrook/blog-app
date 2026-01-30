import { getAllPosts } from "@/actions/posts"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/DataTable"
import { columns } from "./client/Columns"
import Link from "next/link"

export default async function Posts() {
 const data = await getAllPosts()

 return (
  <>
   <div className="flex flex-col p-8">
    <div className="flex justify-between w-full">
     <Breadcrumb>
      <BreadcrumbList>
       <BreadcrumbItem>
        <BreadcrumbLink href={"/dashboard"}>Dashboard</BreadcrumbLink>
       </BreadcrumbItem>
       <BreadcrumbSeparator />
       <BreadcrumbItem>
        <BreadcrumbPage>Posts</BreadcrumbPage>
       </BreadcrumbItem>
      </BreadcrumbList>
     </Breadcrumb>
     <Button type="button" className="cursor-pointer" asChild>
      <Link href={"/posts/new"}>Create new post</Link>
     </Button>
    </div>
   </div>
   <DataTable data={data} columns={columns} />
  </>
 )
}