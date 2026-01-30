import { RocketIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import Link from "next/link"

export default function NotFound() {
 return (
  <Empty>
   <EmptyHeader>
    <EmptyMedia variant="icon">
     <RocketIcon className="text-9xl" size={400} />
    </EmptyMedia>
    <EmptyTitle className="text-9xl font-semibold">404</EmptyTitle>
    <EmptyDescription className="text-lg">Oops! The page you are looking for isn&apos;t found</EmptyDescription>
   </EmptyHeader>
   <EmptyContent>
    <div className="flex gap-2">
     <Button className="cursor-pointer" asChild>
      <Link href={"/"}>Back to home</Link>
     </Button>
    </div>
   </EmptyContent>
  </Empty>
 )
}