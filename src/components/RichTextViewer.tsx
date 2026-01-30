"use client"

import { EditorContent, useEditor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"

interface RichTextViewerProps {
 // eslint-disable-next-line @typescript-eslint/no-explicit-any
 content: string | Record<string, any>
}

export function RichTextViewer({ content }: RichTextViewerProps) {
 const editor = useEditor({
  extensions: [StarterKit],
  content: content,
  editable: false,
  immediatelyRender: false
 })

 if (!editor) {
  return null
 }

 return (
  <EditorContent editor={editor} />
 )
}