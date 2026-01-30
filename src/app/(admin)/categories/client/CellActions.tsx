"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Copy, Edit, Trash } from "lucide-react"
import { toast } from "sonner"
import { removeCategory } from "@/actions/categories"
import { CategoryProps, useCategories } from "@/hooks/use-categories"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Spinner } from "@/components/ui/spinner"

export function CellActions({
 id,
 name
}: CategoryProps) {
 const [isLoading, setIsLoading] = useState<boolean>(false)
 const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false)
 const { setCategory, setOpen } = useCategories()
 const router = useRouter()

 const onCopy = () => {
  navigator.clipboard.writeText(id)
  toast.success(`Category ${name} copied to clipboard`)
 }

 const onRemoveCategory = async () => {
  try {
   setIsLoading(true)
   await removeCategory(id)
  } catch (error) {
   throw new Error(`Something went wrong ${error}`)
  } finally {
   router.refresh()
   toast.success(`Category ${name} deleted successfully`)
   setIsLoading(false)
   setIsDeleteModalOpen(false)
  }
 }

 return (
  <>
   <div className="flex justify-end gap-6">
    <div
     onClick={onCopy}
     title="Copy category ID"
     className="cursor-pointer"
    >
     <Copy />
    </div>
    <div
     onClick={() => {
      setOpen(true)
      setCategory({ id, name })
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
     aria-describedby="category"
     aria-description="delete category"
     className="flex flex-col gap-6 sm:max-w-[425px]"
    >
     <DialogHeader className="gap-6">
      <DialogTitle>Delete Category</DialogTitle>
      <DialogDescription className="flex flex-col">
       <span className="text-md">Are you sure you want to delete {name}?</span>
       <span>This action cannot be undone.</span>
      </DialogDescription>
     </DialogHeader>
     <Button
      type="button"
      variant="destructive"
      onClick={onRemoveCategory}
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