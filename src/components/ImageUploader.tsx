"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { toast } from "sonner"
import { OurFileRouter } from "@/app/api/uploadthing/core"
import { UploadDropzone } from "@/lib/uploadthing"
import { Button } from "./ui/button"
import Image from "next/image"

type ImageUploaderProps = {
 defaultUrl?: string | null
 onChange?: (url: string | null) => void
 endpoint: keyof OurFileRouter
}

export function ImageUploader({
 defaultUrl,
 onChange,
 endpoint
}: ImageUploaderProps) {
 const [value, setValue] = useState<string | null>(defaultUrl ?? null)
 const [showDropzone, setShowDropzone] = useState<boolean>(!defaultUrl)

 const handleSet = (url: string | null) => {
  setValue(url)
  onChange?.(url)
 }

 if (!showDropzone && value) {
  return (
   <div className="relative">
    <div className="relative w-full min-w-[600px] min-h-[200px] shadow-lg overflow-hidden rounded-xl">
     <Image
      src={value}
      alt="Thumbnail"
      fill
      className="object-cover"
     />
    </div>
    <div className="flex gap-2 mt-3">
     <Button
      type="button"
      className="absolute rounded-full right-0 top-0 bg-white opacity-60 hover:opacity-100 shadow-2xl p-2 m-2 cursor-pointer"
     >
      <X />
     </Button>
    </div>
   </div>
  )
 }

 return (
  <div className="relative">
   <UploadDropzone
    endpoint={endpoint}
    content={{
     label: value
      ? "Drop or click to replace the image"
      : "Drop or click to upload an image",
     allowedContent: "PNG, JPG, JPEG, . up to 4MB"
    }}
    appearance={{
     button: "rounded-lg",
     container: "rounded-xl border"
    }}
    onUploadBegin={() => {}}
    onUploadError={() => {
     toast.error("Upload failed")
    }}
    onClientUploadComplete={(res) => {
     const url = res?.[0]?.ufsUrl

     if (url) {
      handleSet(url)
      setShowDropzone(false)
     }
    }}
   />
  </div>
 )
}