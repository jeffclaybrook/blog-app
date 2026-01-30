"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Category } from "@prisma/client"
import { createCategory, updateCategory } from "@/actions/categories"
import { useCategories } from "@/hooks/use-categories"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { DataTable } from "@/components/DataTable"
import { columns } from "./Columns"

const formSchema = z.object({
 name: z.string().min(3, "Name is required")
})

type FormValues = z.infer<typeof formSchema>

export function CategoriesClient({
 categories
}: {
 categories: Category[]
}) {
 const { open, setOpen, category, setCategory } = useCategories()
 const router = useRouter()

 const form = useForm({
  resolver: zodResolver(formSchema),
  defaultValues: {
   name: ""
  },
  mode: "onBlur"
 })

 useEffect(() => {
  if (category) {
   form.setValue("name", category.name)
  }
 }, [category, form])

 const onSubmit = async (data: FormValues) => {
  try {
   if (category?.id) {
    await updateCategory({ id: category.id, name: data.name })
    toast.success("Category updated successfully")
   } else {
    await createCategory(data.name)
    toast.success("Category created successfully")
   }
   router.refresh()
   form.reset()
   setCategory({ id: "", name: "" })
   setOpen(false)
  } catch (error) {
   console.error(error)
   toast.error("Something went wrong")
  }
 }

 return (
  <>
   <Dialog open={open} onOpenChange={setOpen}>
    <Form {...form}>
     <form onSubmit={form.handleSubmit(onSubmit)} id="category-form">
      <DialogContent
       aria-describedby="category"
       aria-description="create category"
       className="sm:max-w-[425px]"
      >
       <DialogHeader>
        <DialogTitle>Edit category</DialogTitle>
       </DialogHeader>
       <FormField
        control={form.control}
        name="name"
        render={({ field }) => (
         <FormItem>
          <FormLabel>Name</FormLabel>
          <FormControl>
           <Input {...field} />
          </FormControl>
         </FormItem>
        )}
       />
       <Button
        type="submit"
        disabled={!form.formState.isValid || form.formState.isSubmitting}
        form="category-form"
        className="cursor-pointer"
       >
        {form.formState.isSubmitting ? <Spinner className="size-6" /> : "Save changes"}
       </Button>
      </DialogContent>
     </form>
    </Form>
   </Dialog>
   <div className="flex flex-col p-8">
    <div className="flex justify-between w-full">
     <Breadcrumb>
      <BreadcrumbList>
       <BreadcrumbItem>
        <BreadcrumbLink href={"/dashboard"}>Dashboard</BreadcrumbLink>
       </BreadcrumbItem>
       <BreadcrumbSeparator />
       <BreadcrumbItem>
        <BreadcrumbPage>Categories</BreadcrumbPage>
       </BreadcrumbItem>
      </BreadcrumbList>
     </Breadcrumb>
     <Button
      type="button"
      onClick={() => setOpen(true)}
      className="cursor-pointer"
     >
      Create new category
     </Button>
    </div>
   </div>
   <div className="flex flex-col p-8">
    <DataTable data={categories} columns={columns} />
   </div>
  </>
 )
}