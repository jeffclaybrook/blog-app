"use client"

import { ChangeEvent, DragEvent, type FormEvent, useState } from "react"
import { type CommandProps, type Editor, Node, type NodeViewProps, NodeViewWrapper, ReactNodeViewRenderer, mergeAttributes } from "@tiptap/react"
import { Image as ImageIcon, Link, Upload } from "lucide-react"
import { cn } from "@/lib/utils"
import { NODE_HANDLES_SELECTED_STYLE_CLASSNAME, isValidUrl } from "@/lib/formatters"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"

export interface ImagePlaceholderOptions {
 // eslint-disable-next-line @typescript-eslint/no-explicit-any
 HTMLAttributes: Record<string, any>
 onDrop: (files: File[], editor: Editor) => void
 onDropRejected?: (files: File[], editor: Editor) => void
 onEmbed: (url: string, editor: Editor) => void
 allowedMimeTypes?: Record<string, string[]>
 maxFiles?: number
 maxSize?: number
}

declare module "@tiptap/core" {
 interface Commands<ReturnType> {
  imagePlaceholder: {
   insertImagePlaceholder: () => ReturnType
  }
 }
}

export const ImagePlaceholder = Node.create<ImagePlaceholderOptions>({
 name: "image-placeholder",
 addOptions() {
  return {
   HTMLAttributes: {},
   onDrop: () => {},
   onDropRejected: () => {},
   onEmbed: () => {}
  }
 },
 group: "block",
 parseHTML() {
  return [{ tag: `div[data-type="${this.name}"]` }]
 },
 renderHTML({ HTMLAttributes }) {
  return ["div", mergeAttributes(HTMLAttributes)]
 },
 addNodeView() {
  return ReactNodeViewRenderer(ImagePlaceholderComponent, {
   className: NODE_HANDLES_SELECTED_STYLE_CLASSNAME
  })
 },
 addCommands() {
  return {
   insertImagePlaceholder: () => (props: CommandProps) => {
    return props.commands.insertContent({
     type: "image-placeholder"
    })
   }
  }
 }
})

function ImagePlaceholderComponent(props: NodeViewProps) {
 const { editor, extension, selected } = props
 const [open, setOpen] = useState<boolean>(false)
 const [url, setUrl] = useState<string>("")
 const [urlError, setUrlError] = useState(false)
 const [isDragActive, setIsDragActive] = useState(false)
 const [isDragReject, setIsDragReject] = useState(false)

 const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
  e.preventDefault()
  e.stopPropagation()
  setIsDragActive(true)
 }

 const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
  e.preventDefault()
  e.stopPropagation()
  setIsDragActive(false)
  setIsDragReject(false)
 }

 const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
  e.preventDefault()
  e.stopPropagation()
 }

 const handleDrop = (e: DragEvent<HTMLDivElement>) => {
  e.preventDefault()
  e.stopPropagation()
  setIsDragActive(false)
  setIsDragReject(false)

  const { files } = e.dataTransfer
  const acceptedFiles: File[] = []
  const rejectedFiles: File[] = []

  Array.from(files).map((file) => {
   if (
    extension.options.allowedMimeTypes &&
    !Object.keys(extension.options.allowedMimeTypes).some((type) =>
     file.type.match(type)
    )
   ) {
    rejectedFiles.push(file)
   } else if (
    extension.options.maxSize &&
    file.size > extension.options.maxSize
   ) {
    rejectedFiles.push(file)
   } else {
    acceptedFiles.push(file)
   }
  })

  if (rejectedFiles.length > 0) {
   setIsDragReject(true)
   extension.options.onDropRejected?.(rejectedFiles, editor)
  }

  if (acceptedFiles.length > 0) {
   handleAcceptedFiles(acceptedFiles)
  }
 }

 const handleAcceptedFiles = (acceptedFiles: File[]) => {
  acceptedFiles.map((file) => {
   const reader = new FileReader()

   reader.onload = () => {
    const src = reader.result as string
    editor.chain().focus().setImage({ src }).run()
   }

   reader.readAsDataURL(file)
  })

  if (extension.options.onDrop) {
   extension.options.onDrop(acceptedFiles, editor)
  }
 }

 const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
  const files = Array.from(e.target.files || [])
  handleAcceptedFiles(files)
 }

 const handleInsertEmbed = (e: FormEvent) => {
  e.preventDefault()
  const valid = isValidUrl(url)

  if (!valid) {
   setUrlError(true)
   return
  }

  if (url !== "") {
   editor.chain().focus().setImage({ src: url }).run()
   extension.options.onEmbed(url, editor)
  }
 }

 return (
  <NodeViewWrapper className="w-full">
   <Popover open={open} modal>
    <PopoverTrigger
     onClick={() => {
      setOpen(true)
     }}
     className="w-full"
     asChild
    >
     <div
      className={cn(
       "flex items-center gap-3 cursor-pointer rounded-md bg-accent p-2 py-3 text-sm text-accent-foreground transition-colors hover:bg-secondary",
       selected && "bg-primary/10 hover:bg-primary/20"
      )}
     >
      <ImageIcon className="size-6" />
      Add an image
     </div>
    </PopoverTrigger>
    <PopoverContent
     className="w-[450px] px-0 py-2"
     onPointerDownOutside={() => {
      setOpen(false)
     }}
     onEscapeKeyDown={() => {
      setOpen(false)
     }}
    >
     <Tabs defaultValue="upload" className="px-3">
      <TabsList>
       <TabsTrigger value="upload" className="px-2 py-1 text-sm">
        <Upload className="size-4 mr-2" />
        Upload
       </TabsTrigger>
       <TabsTrigger value="url" className="px-2 py-1 text-sm">
        <Link className="size-4 mr-2" />
        Embed
       </TabsTrigger>
      </TabsList>
      <TabsContent value="upload">
       <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={cn(
         "my-2 rounded-md border border-dashed text-sm transition-colors",
         isDragActive && "border-primary bg-secondary",
         isDragReject && "border-destructive bg-destructive/10",
         "hover:bg-secondary"
        )}
       >
        <input
         type="file"
         accept={Object.keys(
          extension.options.allowedMimeTypes || {}
         ).join(",")}
         multiple={extension.options.maxFiles !== 1}
         onChange={handleFileInputChange}
         className="hidden"
         id="file-input"
        />
        <label htmlFor="file-input" className="flex flex-col items-center justify-center text-center h-28 w-fulll cursor-pointer">
         <Upload className="size-6 mx-auto mb-2" />
         Drag & drop or click to upload
        </label>
       </div>
      </TabsContent>
      <TabsContent value="url">
       <form onSubmit={handleInsertEmbed}>
        <Input
         value={url}
         onChange={(e) => {
          setUrl(e.target.value)
          if (urlError) {
           setUrlError(false)
          }
         }}
         placeholder="Paste the image link..."
        />
        {urlError && (
         <p className="text-xs text-destructive py-1.5">Please enter a valid URL</p>
        )}
        <Button
         type="button"
         size="sm"
         onClick={handleInsertEmbed}
         className="h-8 w-full my-2 p-2 text-xs"
        >
         Embed Image
        </Button>
        <p className="text-center text-xs text-gray-700">Works with any image from the web</p>
       </form>
      </TabsContent>
     </Tabs>
    </PopoverContent>
   </Popover>
  </NodeViewWrapper>
 )
}