import { getCategories } from "@/actions/categories"
import { getUniquePost } from "@/actions/posts"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { PostForm } from "@/components/PostForm"

export default async function Post({
 params
}: {
 params: Promise<{ id: string }>
}) {
 const { id } = await params
 const post = await getUniquePost(id)
 const categories = await getCategories()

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
        <BreadcrumbLink href={"/posts"}>Posts</BreadcrumbLink>
       </BreadcrumbItem>
       <BreadcrumbSeparator />
       <BreadcrumbItem>
        <BreadcrumbPage>{id === "new" ? "New" : post.title}</BreadcrumbPage>
       </BreadcrumbItem>
      </BreadcrumbList>
     </Breadcrumb>
    </div>
   </div>
   <div className="flex flex-col p-8">
    {post ? (
     <PostForm
      id={post.id}
      title={post.title}
      content={post.content}
      imageUrl={post.imageUrl}
      categoryId={post.categoryId!}
      tags={post.tags.map((tag) => ({ label: tag, value: tag }))}
      status={post.status}
      categories={categories}
      slug={post.slug}
     />
    ) : (
     <PostForm
      id=""
      title=""
      content=""
      imageUrl=""
      categoryId=""
      tags={[]}
      status=""
      categories={categories}
      slug=""
     />
    )}
   </div>
  </>
 )
}