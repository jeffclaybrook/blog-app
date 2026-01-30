"use client"

import { ComponentProps } from "react"
import { Image as ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"
import { useToolbar } from "./ToolbarProvider"

type ButtonProps = ComponentProps<typeof Button>

export function ImagePlaceholderToolbar({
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
      editor?.isActive("image-placeholder") && "bg-accent",
      className
     )}
     onClick={(e) => {
      onClick?.(e)
     }}
     {...props}
    >
     {children || <ImageIcon className="size-4" />}
    </Button>
   </TooltipTrigger>
   <TooltipContent>
    <span>Image</span>
   </TooltipContent>
  </Tooltip>
 )
}