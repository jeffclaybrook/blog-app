import { getPostsByCategory } from "@/actions/blog"
import { Header } from "@/components/Header"
import { Pagination } from "@/components/Pagination"
import { PostCard } from "@/components/PostCard"

export default async function Category({
 params,
 searchParams
}: {
 params: Promise<{ id: string }>
 searchParams: Promise<{ page?: string }>
}) {
 const { id } = await params
 const searchArgs = await searchParams
 const page = Number(searchArgs.page) || 1
 const { posts, totalPages, currentPage } = await getPostsByCategory(id, page)
 const foundPost = posts.find((post) => post.categoryId === id)

 return (
  <>
   <Header about={foundPost?.category?.name} />
   <div className="flex flex-col justify-between gap-6 min-h-dvh h-full">
    <div className="grid md:grid-cols-4 gap-6 my-8 container mx-auto p-4">
     {posts.map((post) => (
      <PostCard key={post.id} post={post} />
     ))}
    </div>
    {posts.length > 0 && (
     <Pagination
      page={page}
      currentPage={currentPage}
      totalPages={totalPages}
      pageUrl={`/blog/category/${id}`}
     />
    )}
   </div>
  </>
 )
}