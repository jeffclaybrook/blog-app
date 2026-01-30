"use client"

import { ComponentProps } from "react"
import { ItalicIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"
import { useToolbar } from "./ToolbarProvider"

type ButtonProps = ComponentProps<typeof Button>

export function ItalicToolbar({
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
      editor?.isActive("italic") && "bg-accent",
      className
     )}
     onClick={(e) => {
      editor?.chain().focus().toggleItalic().run()
      onClick?.(e)
     }}
     disabled={!editor?.can().chain().focus().toggleItalic().run()}
     {...props}
    >
     {children || <ItalicIcon className="size-4" />}
    </Button>
   </TooltipTrigger>
   <TooltipContent>
    <span>Italic</span>
   </TooltipContent>
  </Tooltip>
 )
}