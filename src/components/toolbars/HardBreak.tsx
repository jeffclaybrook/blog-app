"use client"

import { ComponentProps } from "react"
import { WrapText } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"
import { useToolbar } from "./ToolbarProvider"

type ButtonProps = ComponentProps<typeof Button>

export function HardBreakToolbar({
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
      editor?.chain().focus().setHardBreak().run()
      onClick?.(e)
     }}
     {...props}
    >
     {children || <WrapText className="size-4" />}
    </Button>
   </TooltipTrigger>
   <TooltipContent>
    <span>Hard Break</span>
   </TooltipContent>
  </Tooltip>
 )
}