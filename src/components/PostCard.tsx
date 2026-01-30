"use client"

import { Category, Post } from "@prisma/client"
import { MoveRight } from "lucide-react"
import { format } from "date-fns"
import { stripHtml } from "@/lib/formatters"
import { Badge } from "./ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import Image from "next/image"
import Link from "next/link"

interface PostCardProps {
 post: Post & { category: Category | null } & {
  user: {
   name: string
   id: string
   image: string | null
   savedPosts: string[]
  }
 }
}

export function PostCard({ post }: PostCardProps) {
 const excerpt = stripHtml(post.content)

 return (
  <Card className="w-full p-0 pb-4 border-0 shadow-md gap-1 relative">
   <div className="relative h-60">
    <Image
     src={post.imageUrl}
     alt={post.title}
     fill
     sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
     className="rounded-sm object-cover"
    />
   </div>
   <CardHeader className="gap-0">
    <CardTitle className="font-semibold linie-clamp-3 pt-2">{post.title}</CardTitle>
   </CardHeader>
   <CardContent>
    <p className="text-sm line-clamp-3">{excerpt}</p>
    <div className="flex gap-2 flex-wrap py-6">
     {post.tags.map((tag) => (
      <Link key={tag} href={`/blog/tag/${tag}`}>
       <Badge variant="secondary">#{tag}</Badge>
      </Link>
     ))}
    </div>
    <div className="flex justify-between gap-2 w-full">
     <div className="flex gap-1">
      <div className="size-8 relative rounded-full shadow-lg">
       <Image
        src={post.user.image!}
        alt={post.user.name}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="rounded-full shadow-lg"
       />
      </div>
      <div className="flex flex-col gap-1">
       <span className="text-[10px] font-semibold">{post.user.name}</span>
       <span className="text-[10px] font-semibold text-neutral-500">{format(post.createdAt, "dd/MM/yyyy")}</span>
      </div>
     </div>
     <Link href={`/blog/posts/${post.slug}`} className="flex items-center gap-1 text-xs font-medium">
      Read more
      <MoveRight />
     </Link>
    </div>
   </CardContent>
  </Card>
 )
}