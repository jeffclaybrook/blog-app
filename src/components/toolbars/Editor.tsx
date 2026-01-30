"use client"

import { EditorContent, type Extension, useEditor } from "@tiptap/react"
import { Separator } from "../ui/separator"
import { ImageExtension } from "../extensions/Image"
import { ImagePlaceholder } from "../extensions/ImagePlaceholder"
import { BlockquoteToolbar } from "./Blockquote"
import { BoldToolbar } from "./Bold"
import { BulletListToolbar } from "./BulletList"
import { CodeToolbar } from "./Code"
import { CodeBlockToolbar } from "./CodeBlock"
import { HardBreakToolbar } from "./HardBreak"
import { HorizontalRuleToolbar } from "./HorizontalRule"
import { ImagePlaceholderToolbar } from "./ImagePlaceholderToolbar"
import { ItalicToolbar } from "./Italic"
import { OrderedListToolbar } from "./OrderedList"
import { RedoToolbar } from "./Redo"
import { StrikethroughToolbar } from "./Strikethrough"
import { ToolbarProvider } from "./ToolbarProvider"
import { UndoToolbar } from "./Undo"
import StarterKit from "@tiptap/starter-kit"

const extensions = [
 StarterKit.configure({
  orderedList: {
   HTMLAttributes: {
    class: "list-decimal"
   }
  },
  bulletList: {
   HTMLAttributes: {
    class: "list-disc"
   }
  },
  code: {
   HTMLAttributes: {
    class: "bg-accent rounded-md p-1"
   }
  },
  horizontalRule: {
   HTMLAttributes: {
    class: "my-2"
   }
  },
  codeBlock: {
   HTMLAttributes: {
    class: "bg-primary text-primary-foreground p-2 text-sm rounded-md p-1"
   }
  },
  heading: {
   levels: [1, 2, 3, 4],
   HTMLAttributes: {
    class: "tiptap-heading"
   }
  }
 }),
 ImageExtension,
 ImagePlaceholder
]

export function RichTextEditor({
 content,
 onChange
}: {
 content: string
 onChange: (richText: string) => void
}) {
 const editor = useEditor({
  extensions: extensions as Extension[],
  content,
  editable: true,
  onUpdate: () => {
   const htmlContent = editor?.getHTML() as string
   onChange(htmlContent)
  },
  immediatelyRender: false
 })

 if (!editor) {
  return null
 }

 return (
  <div className="w-full border relative rounded-md overflow-hidden pb-3">
   <div className="flex items-center justify-between w-full py-2 px-2 border-b sticky top-0 left-0 bg-background z-20">
    <ToolbarProvider editor={editor}>
     <div className="flex items-center gap-2">
      <UndoToolbar />
      <RedoToolbar />
      <Separator orientation="vertical" className="h-7" />
      <BoldToolbar />
      <ItalicToolbar />
      <StrikethroughToolbar />
      <BulletListToolbar />
      <OrderedListToolbar />
      <CodeToolbar />
      <CodeBlockToolbar />
      <HorizontalRuleToolbar />
      <BlockquoteToolbar />
      <HardBreakToolbar />
      <ImagePlaceholderToolbar />
     </div>
    </ToolbarProvider>
   </div>
   <div
    className="cursor-text min-h-72 bg-background"
    onClick={() => {
     editor?.chain().focus().run()
    }}
   >
    <EditorContent editor={editor} className="outline-none" />
   </div>
  </div>
 )
}