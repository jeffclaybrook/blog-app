"use client"

import { useRouter } from "next/navigation"
import { MoveLeft, MoveRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "./ui/button"

export function Pagination({
 currentPage,
 totalPages,
 page,
 pageUrl
}: {
 currentPage: number
 totalPages: number
 page: number
 pageUrl?: string
}) {
 const router = useRouter()

 return (
  <div className="flex gap-6 w-full pb-14">
   <div className="flex justify-center gap-6 w-full">
    <Button
     type="button"
     disabled={currentPage === 1}
     onClick={() => {
      router.push(
       `${pageUrl ? `pageUrl?page=${currentPage - 1}` : `?page=${currentPage - 1}`}`
      )
     }}
     className={cn(
      "flex items-center justify-center size-10 rounded-full shadow-lg cursor-pointer opacity-100",
      currentPage === 1 && "opacity-50 pointer-events-none"
     )}
    >
     <MoveLeft />
    </Button>
    <div className="flex items-center justify-between gap-6 text-sm">Page {page} of {totalPages}</div>
    <Button
     type="button"
     disabled={currentPage === totalPages}
     onClick={() => {
      router.push(
       `${pageUrl ? `pageUrl?page=${currentPage + 1}` : `?page=${currentPage + 1}`}`
      )
     }}
     className={cn(
      "flex items-center justify-center size-10 rounded-full shadow-lg cursor-pointer opacity-100",
      currentPage === totalPages && "opacity-50 pointer-events-none"
     )}
    >
     <MoveRight />
    </Button>
   </div>
  </div>
 )
}