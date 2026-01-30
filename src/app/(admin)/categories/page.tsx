import { getCategories } from "@/actions/categories"
import { CategoriesClient } from "./client/CategoriesClient"

export default async function Categories() {
 const data = await getCategories()

 return (
  <CategoriesClient categories={data!} />
 )
}