"use client"

import { ComponentProps } from "react"
import { ListOrdered } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"
import { useToolbar } from "./ToolbarProvider"

type ButtonProps = ComponentProps<typeof Button>

export function OrderedListToolbar({
 className,
 onClick,
 children,
 ...props
}: ButtonProps) {
 const { editor } = useToolbar()

 return (
  <Tooltip>
   <TooltipTrigger asChild>
    <Button
     type="button"
     variant="ghost"
     size="icon"
     className={cn(
      "size-8",
      editor?.isActive("orderedList") && "bg-accent",
      className
     )}
     onClick={(e) => {
      editor?.chain().focus().toggleOrderedList().run()
      onClick?.(e)
     }}
     disabled={!editor?.can().chain().focus().toggleOrderedList().run()}
     {...props}
    >
     {children || <ListOrdered className="size-4" />}
    </Button>
   </TooltipTrigger>
   <TooltipContent>
    <span>Ordered List</span>
   </TooltipContent>
  </Tooltip>
 )
}