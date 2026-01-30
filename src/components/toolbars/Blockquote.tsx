"use client"

import { ComponentProps } from "react"
import { TextQuote } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"
import { useToolbar } from "./ToolbarProvider"

type ButtonProps = ComponentProps<typeof Button>

export function BlockquoteToolbar({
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
      editor?.isActive("blockquote") && "bg-accent",
      className
     )}
     onClick={(e) => {
      editor?.chain().focus().toggleBlockquote().run()
      onClick?.(e)
     }}
     disabled={!editor?.can().chain().focus().toggleBlockquote().run()}
     {...props}
    >
     {children || <TextQuote className="size-4" />}
    </Button>
   </TooltipTrigger>
   <TooltipContent>
    <span>Blockquote</span>
   </TooltipContent>
  </Tooltip>
 )
}