"use client"

import { ComponentProps } from "react"
import { BoldIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"
import { useToolbar } from "./ToolbarProvider"

type ButtonProps = ComponentProps<typeof Button>

export function BoldToolbar({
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
      editor?.isActive("bold") && "bg-accent",
      className
     )}
     onClick={(e) => {
      editor?.chain().focus().toggleBold().run()
      onClick?.(e)
     }}
     disabled={!editor?.can().chain().focus().toggleBold().run()}
     {...props}
    >
     {children || <BoldIcon className="size-4" />}
    </Button>
   </TooltipTrigger>
   <TooltipContent>
    <span>Bold</span>
   </TooltipContent>
  </Tooltip>
 )
}