/* eslint-disable @next/next/no-img-element */
"use client"

import { MouseEvent, TouchEvent, useEffect, useRef, useState } from "react"
import { NodeViewContent, type NodeViewProps, NodeViewWrapper, ReactNodeViewRenderer } from "@tiptap/react"
import { AlignCenter, AlignLeft, AlignRight, Maximize, MoreVertical, Trash } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu"
import { Separator } from "../ui/separator"
import Image from "@tiptap/extension-image"

export const ImageExtension = Image.extend({
 addAttributes() {
  return {
   src: {
    default: null
   },
   alt: {
    default: null
   },
   title: {
    default: null
   },
   width: {
    default: "100%"
   },
   height: {
    default: null
   },
   align: {
    default: "center"
   }
  }
 },
 addNodeView() {
  return ReactNodeViewRenderer(TiptapImage)
 }
})

function TiptapImage(props: NodeViewProps) {
 const { node, editor, selected, deleteNode, updateAttributes } = props
 const [resizing, setResizing] = useState<boolean>(false)
 const [resizingPosition, setResizingPosition] = useState<"left" | "right">("left")
 const [resizeInitialWidth, setResizeInitialWidth] = useState<number>(0)
 const [resizeInitialMouseX, setResizeInitialMouseX] = useState<number>(0)
 const [openedMore, setOpenedMore] = useState<boolean>(false)
 const imageRef = useRef<HTMLImageElement | null>(null)
 const nodeRef = useRef<HTMLDivElement | null>(null)

 function handleResizingPosition({
  e,
  position
 }: {
  e: MouseEvent<HTMLDivElement>
  position: "left" | "right"
 }) {
  startResize(e)
  setResizingPosition(position)
 }

 const startResize = (e: MouseEvent<HTMLDivElement>) => {
  e.preventDefault()
  setResizing(true)
  setResizeInitialMouseX(e.clientX)
  
  if (imageRef.current) {
   setResizeInitialWidth(imageRef.current.offsetWidth)
  }
 }

 const resize = (e: MouseEvent) => {
  if (!resizing) {
   return
  }

  let dx = e.clientX - resizeInitialMouseX

  if (resizingPosition === "left") {
   dx = resizeInitialMouseX - e.clientX
  }

  const newWidth = Math.max(resizeInitialWidth + dx, 150)
  const parentWidth = nodeRef.current?.parentElement?.offsetWidth || 0

  if (newWidth < parentWidth) {
   updateAttributes({
    width: newWidth
   })
  }
 }

 const endResize = () => {
  setResizing(false)
  setResizeInitialMouseX(0)
  setResizeInitialWidth(0)
 }

 const handleTouchStart = (e: TouchEvent, position: "left" | "right") => {
  e.preventDefault()
  setResizing(true)
  setResizingPosition(position)
  setResizeInitialMouseX(e.touches[0].clientX)

  if (imageRef.current) {
   setResizeInitialWidth(imageRef.current.offsetWidth)
  }
 }

 const handleTouchMove = (e: TouchEvent) => {
  if (!resizing) {
   return
  }

  let dx = e.touches[0].clientX - resizeInitialMouseX

  if (resizingPosition === "left") {
   dx = resizeInitialMouseX - e.touches[0].clientX
  }

  const newWidth = Math.max(resizeInitialWidth + dx, 150)
  const parentWidth = nodeRef.current?.parentElement?.offsetWidth || 0

  if (newWidth < parentWidth) {
   updateAttributes({
    width: newWidth
   })
  }
 }

 const handleTouchEnd = () => {
  setResizing(false)
  setResizeInitialMouseX(0)
  setResizeInitialWidth(0)
 }

 useEffect(() => {
  window.addEventListener("mousemove", resize)
  window.addEventListener("mouseup", endResize)
  window.addEventListener("touchmove", handleTouchMove)
  window.addEventListener("touchend", handleTouchEnd)

  return () => {
   window.removeEventListener("mousemove", resize)
   window.removeEventListener("mouseup", endResize)
   window.removeEventListener("touchmove", handleTouchMove)
   window.removeEventListener("touchend", handleTouchEnd)
  }
 // eslint-disable-next-line react-hooks/exhaustive-deps
 }, [resizing, resizeInitialMouseX, resizeInitialWidth])

 return (
  <NodeViewWrapper
   ref={nodeRef}
   className={cn(
    "flex flex-col relative rounded-md border-2 border-transparent",
    selected ? "border-blue-300" : "",
    node.attrs.align === "left" && "left-0 -translate-x-0",
    node.attrs.align === "center" && "left-1/2 -translate-x-1/2",
    node.attrs.align === "right" && "left-full -translate-x-full",
   )}
   style={{ width: node.attrs.width }}
  >
   <div
    className={cn(
     "flex flex-col rounded-md group relative",
     resizing && ""
    )}
   >
    <img
     src={node.attrs.src}
     alt={node.attrs.alt}
     ref={imageRef}
     title={node.attrs.title}
    />
    <NodeViewContent className="text-center">{node.attrs.title}</NodeViewContent>
    {editor?.isEditable && (
     <>
      <div
       className="flex items-center justify-start p-2 absolute inset-y-0 z-20 w-[25px] cursor-col-resize"
       style={{ left: 0 }}
       onMouseDown={(e) => handleResizingPosition({ e: e, position: "left" })}
       onTouchStart={(e) => handleTouchStart(e, "left")}
      >
       <div className="z-20 h-[70px] w-1 rounded-xl border bg-[rgba(0,0,0,0.65)] opacity-0 transition-all group-hover:opacity-100" />
      </div>
      <div
       className="flex items-center justify-end p-2 absolute inset-y-0 z-20 w-[25px] cursor-col-resize"
       style={{ right: 0 }}
       onMouseDown={(e) => handleResizingPosition({ e: e, position: "right" })}
       onTouchStart={(e) => handleTouchStart(e, "right")}
      >
       <div className="z-20 h-[70px] w-1 rounded-xl border bg-[rgba(0,0,0,0.65)] opacity-0 transition-all group-hover:opacity-100" />
      </div>
      <div
       className={cn(
        "flex items-center gap-1 absolute right-4 top-4 rounded-md border bg-background p-1 opacity-0 transition-opacity",
        !resizing && "group-hover:opacity-100",
        openedMore && "opacity-100"
       )}
      >
       <Button
        type="button"
        variant="ghost"
        size="icon"
        className={cn(
         "size-7",
         node.attrs.align === "left" && "bg-accent"
        )}
        onClick={() => {
         updateAttributes({
          align: "left"
         })
        }}
       >
        <AlignLeft className="size-4" />
       </Button>
       <Button
        type="button"
        variant="ghost"
        size="icon"
        className={cn(
         "size-7",
         node.attrs.align === "center" && "bg-accent"
        )}
        onClick={() => {
         updateAttributes({
          align: "center"
         })
        }}
       >
        <AlignCenter className="size-4" />
       </Button>
       <Button
        type="button"
        variant="ghost"
        size="icon"
        className={cn(
         "size-7",
         node.attrs.align === "right" && "bg-accent"
        )}
        onClick={() => {
         updateAttributes({
          align: "right"
         })
        }}
       >
        <AlignRight className="size-4" />
       </Button>
       <Separator orientation="vertical" className="h-[20px]" />
       <DropdownMenu
        open={openedMore}
        onOpenChange={(val) => {
         setOpenedMore(val)
        }}
       >
        <DropdownMenuTrigger asChild>
         <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-7"
         >
          <MoreVertical className="size-4" />
         </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
         align="start"
         alignOffset={-90}
         className="mt-1 text-sm"
        >
         <DropdownMenuItem
          onClick={() => {
           updateAttributes({
            width: "fit-content"
           })
          }}
         >
          <Maximize className="size-4 mr-2" />
          Full Screen
         </DropdownMenuItem>
         <DropdownMenuSeparator />
         <DropdownMenuItem
          className="text-destructive focus:text-destructive"
          onClick={() => {
           deleteNode()
          }}
         >
          <Trash className="size-4 mr-2" />
          Delete Image
         </DropdownMenuItem>
        </DropdownMenuContent>
       </DropdownMenu>
      </div>
     </>
    )}
   </div>
  </NodeViewWrapper>
 )
}