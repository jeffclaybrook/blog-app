"use client"

import { ComponentProps } from "react"
import { CornerUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"
import { useToolbar } from "./ToolbarProvider"

type ButtonProps = ComponentProps<typeof Button>

export function RedoToolbar({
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
      className
     )}
     onClick={(e) => {
      editor?.chain().focus().redo().run()
      onClick?.(e)
     }}
     disabled={!editor?.can().chain().focus().redo().run()}
     {...props}
    >
     {children || <CornerUpRight className="size-4" />}
    </Button>
   </TooltipTrigger>
   <TooltipContent>
    <span>Redo</span>
   </TooltipContent>
  </Tooltip>
 )
}