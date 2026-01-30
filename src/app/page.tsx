import { getPosts } from "@/actions/blog"
import { authSession } from "@/lib/auth-utils"
import { Header } from "@/components/Header"
import { Navbar } from "@/components/Navbar"
import { Pagination } from "@/components/Pagination"
import { PostCard } from "@/components/PostCard"

export default async function Home({
 searchParams
}: {
 searchParams: Promise<{ page?: string }>
}) {
 const params = await searchParams
 const page = Number(params.page) || 1
 const { posts, totalPages, currentPage } = await getPosts(page)
 const session = await authSession()

 return (
  <>
   <div className="relative w-full">
    <Navbar userName={session?.user.name} userImage={session?.user.image as string} />
   </div>
   <Header />
   <div className="flex flex-col justify-center gap-6">
    <div className="grid md:grid-cols-4 gap-6 py-6 container mx-auto p-4">
     {posts.map((post) => (
      <PostCard key={post.id} post={post} />
     ))}
    </div>
    {posts.length > 0 && (
     <Pagination
      page={page}
      currentPage={currentPage}
      totalPages={totalPages}
     />
    )}
   </div>
  </>
 )
}