import { Header } from "@/components/Header"
import { Navbar } from "@/components/Navbar"
import { SkeletonCard } from "@/components/SkeletonCard"

export default function Loading() {
 return (
  <div className="flex flex-col min-h-dvh min-w-dvw w-full overflow-hidden">
   <div className="relative w-full">
    <Navbar />
   </div>
   <Header />
   <div className="flex flex-col justify-center gap-6">
    <div className="grid md:grid-cols-4 gap-6 my-8 mx-auto container">
     {Array.from({ length: 8 }, (k, v) => v).map((item) => (
      <SkeletonCard key={item} />
     ))}
    </div>
   </div>
  </div>
 )
}