export function Header({
 about
}: {
 about?: string
}) {
 return (
  <div className="flex flex-col items-center justify-center gap-1 w-full p-16 text-white container mx-auto rounded-md text-center bg-linear-to-r from-blue-500 to-purple-500 shadow-lg">
   <h1 className="text-xl md:text-2xl font-semibold">
    Latest news, tips, and insights <br />
    {about ? `about ${about}` : "from our team of tech experts"}
   </h1>
   <p className="text-xs">
    Here you will always find the latest news, more information about <br />
    tech, AI trends and software. Stay informed!
   </p>
  </div>
 )
}