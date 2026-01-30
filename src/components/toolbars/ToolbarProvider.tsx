"use client"

import { ReactNode, createContext, useContext } from "react"
import type { Editor } from "@tiptap/react"

export interface ToolbarContextProps {
 editor: Editor
}

export const ToolbarContext = createContext<ToolbarContextProps | null>(null)

interface ToolbarProviderProps {
 editor: Editor
 children: ReactNode
}

export function ToolbarProvider({
 editor,
 children
}: ToolbarProviderProps) {
 return (
  <ToolbarContext.Provider value={{ editor }}>{children}</ToolbarContext.Provider>
 )
}

export function useToolbar() {
 const context = useContext(ToolbarContext)

 if (!context) {
  throw new Error("useToolbar must be used within a ToolbarProvider")
 }

 return context
}