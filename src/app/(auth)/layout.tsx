import { ReactNode } from "react"

export default function AuthLayout({
 children
}: {
 children: ReactNode
}) {
 return (
  <div className="flex items-center justify-cener h-dvh w-full">{children}</div>
 )
}