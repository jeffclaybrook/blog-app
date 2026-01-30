"use client"

import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown } from "lucide-react"
import { Category } from "@prisma/client"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { CellActions } from "./CellActions"

export const columns: ColumnDef<Category>[] = [
 {
  id: "select",
  header: ({ table }) => (
   <Checkbox
    checked={
     table.getIsAllPageRowsSelected() ||
     (table.getIsSomePageRowsSelected() && "indeterminate")
    }
    onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
    aria-label="Select all"
   />
  ),
  cell: ({ row }) => (
   <Checkbox
    checked={row.getIsSelected()}
    onCheckedChange={(value) => row.toggleSelected(!!value)}
    aria-label="Select row"
   />
  ),
  enableSorting: false,
  enableHiding: false
 },
 {
  accessorKey: "name",
  header: ({ column }) => (
   <Button
    type="button"
    variant="ghost"
    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
   >
    Name
    <ArrowUpDown />
   </Button>
  ),
  cell: ({ row }) => (
   <div className="lowercase">{row.getValue("name")}</div>
  )
 },
 {
  id: "actions",
  enableHiding: false,
  cell: ({ row }) => (
   <CellActions name={row.original.name} id={row.original.id} />
  )
 }
]