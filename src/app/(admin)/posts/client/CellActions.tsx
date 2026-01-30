"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Copy, Edit, Trash } from "lucide-react"
import { toast } from "sonner"
import { removePost } from "@/actions/posts"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Spinner } from "@/components/ui/spinner"

export function CellActions({
 id
}: {
 id: string
}) {
 const [isLoading, setIsLoading] = useState<boolean>(false)
 const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false)
 const router = useRouter()

 const onCopy = () => {
  navigator.clipboard.writeText(id)
  toast.success(`Post copied to clipboard`)
 }

 const onRemovePost = async () => {
  try {
   setIsLoading(true)
   await removePost(id)
  } catch (error) {
   throw new Error(`Something went wrong ${error}`)
  } finally {
   router.refresh()
   toast.success(`Post deleted successfully`)
   setIsLoading(false)
   setIsDeleteModalOpen(false)
  }
 }

 return (
  <>
   <div className="flex justify-end gap-6">
    <div
     onClick={onCopy}
     title="Copy post ID"
     className="cursor-pointer"
    >
     <Copy />
    </div>
    <div
     onClick={() => {
      router.push(`/post/$id`)
     }}
     title="Edit"
     className="cursor-pointer"
    >
     <Edit />
    </div>
    <div
     onClick={() => setIsDeleteModalOpen(true)}
     title="Delete"
     className="cursor-pointer"
    >
     <Trash className="text-destructive" />
    </div>
   </div>
   <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
    <DialogContent
     aria-describedby="post"
     aria-description="delete post"
     className="flex flex-col gap-6 sm:max-w-[425px]"
    >
     <DialogHeader className="gap-6">
      <DialogTitle>Delete Post</DialogTitle>
      <DialogDescription className="flex flex-col">
       <span className="text-md">Are you sure you want to delete this post?</span>
       <span>This action cannot be undone.</span>
      </DialogDescription>
     </DialogHeader>
     <Button
      type="button"
      variant="destructive"
      onClick={onRemovePost}
      disabled={isLoading}
      className="self-end cursor-pointer max-w-40"
     >
      {isLoading ? <Spinner className="size-6" /> : "Delete"}
     </Button>
    </DialogContent>
   </Dialog>
  </>
 )
}