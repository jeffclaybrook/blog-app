"use client"

import { ComponentProps } from "react"
import { Strikethrough } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"
import { useToolbar } from "./ToolbarProvider"

type ButtonProps = ComponentProps<typeof Button>

export function StrikethroughToolbar({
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
      editor?.isActive("strike") && "bg-accent",
      className
     )}
     onClick={(e) => {
      editor?.chain().focus().toggleStrike().run()
      onClick?.(e)
     }}
     disabled={!editor?.can().chain().focus().toggleStrike().run()}
     {...props}
    >
     {children || <Strikethrough className="size-4" />}
    </Button>
   </TooltipTrigger>
   <TooltipContent>
    <span>Strikethrough</span>
   </TooltipContent>
  </Tooltip>
 )
}