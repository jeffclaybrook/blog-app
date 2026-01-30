"use client"

import { ComponentProps } from "react"
import { Code2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"
import { useToolbar } from "./ToolbarProvider"

type ButtonProps = ComponentProps<typeof Button>

export function CodeToolbar({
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
      editor?.isActive("code") && "bg-accent",
      className
     )}
     onClick={(e) => {
      editor?.chain().focus().toggleCode().run()
      onClick?.(e)
     }}
     disabled={!editor?.can().chain().focus().toggleCode().run()}
     {...props}
    >
     {children || <Code2 className="size-4" />}
    </Button>
   </TooltipTrigger>
   <TooltipContent>
    <span>Code</span>
   </TooltipContent>
  </Tooltip>
 )
}