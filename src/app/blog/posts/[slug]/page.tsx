import { format } from "date-fns"
import { getBlogPostBySlug, updatePostViews } from "@/actions/blog"
import { Badge } from "@/components/ui/badge"
import { RichTextViewer } from "@/components/RichTextViewer"
import Image from "next/image"
import Link from "next/link"

export default async function Post({
 params
}: {
 params: Promise<{ slug: string }>
}) {
 const { slug } = await params
 const post = await getBlogPostBySlug(slug)

 await updatePostViews(post?.id as string)

 if (!post) {
  return null
 }

 return (
  <div className="flex flex-col items-center p-6 md:p-0 w-full">
   <div className="flex flex-col justify-center gap-6 max-w-6xl">
    <h1 className="text-2xl md:text-5xl font-semibold">{post.title}</h1>
    <div className="flex gap-6 text-sm">
     <div className="flex gap-6">
      <div className="size-8 relative rounded-full shadow-lg">
       <Image
        src={post.user.image!}
        alt={post.user.name}
        fill
        className="rounded-full shadow-lg"
       />
      </div>
      <div className="flex flex-col gap-1">
       <span className="text-xs font-medium">{post.user.name}</span>
       <span className="text-xs text-neutral-500 font-medium">{format(post.createdAt, "MM/dd/yyyy")}</span>
      </div>
      <Link href={`/blog/category/${post.categoryId}`} className="font-semibold">{post.category?.name}</Link>
     </div>
    </div>
    <div className="relative h-80 w-full">
     <Image
      src={post.imageUrl}
      alt={post.title}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      className="rounded-sm object-cover"
     />
    </div>
    <RichTextViewer content={post.content} />
    <div className="flex gap-2 flex-wrap py-6">
     {post.tags.map((tag) => (
      <Link key={tag} href={`/blog/tag/${tag}`}>
       <Badge variant="secondary">#{tag}</Badge>
      </Link>
     ))}
    </div>
   </div>
  </div>
 )
}