"use client"

import { ComponentProps } from "react"
import { List } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"
import { useToolbar } from "./ToolbarProvider"

type ButtonProps = ComponentProps<typeof Button>

export function BulletListToolbar({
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
      editor?.isActive("bulletList") && "bg-accent",
      className
     )}
     onClick={(e) => {
      editor?.chain().focus().toggleBulletList().run()
      onClick?.(e)
     }}
     disabled={!editor?.can().chain().focus().toggleBulletList().run()}
     {...props}
    >
     {children || <List className="size-4" />}
    </Button>
   </TooltipTrigger>
   <TooltipContent>
    <span>Bullet List</span>
   </TooltipContent>
  </Tooltip>
 )
}