"use server"

import { CategoryProps } from "@/hooks/use-categories"
import { authSession } from "@/lib/auth-utils"
import { prisma } from "@/lib/prisma"

export async function getCategories() {
 try {
  const session = await authSession()

  if (!session) {
   throw new Error("Unauthorized")
  }

  const res = await prisma.category.findMany({
   orderBy: {
    createdAt: "desc"
   }
  })

  return res
 } catch (error) {
  console.error(error)
  throw new Error("Something went wrong")
 }
}

export async function getCategoriesWithUser() {
 try {
  const session = await authSession()

  if (!session) {
   throw new Error("Unauthorized")
  }

  const res = await prisma.category.findMany({
   orderBy: {
    createdAt: "desc"
   },
   include: {
    user: true
   }
  })

  return res
 } catch (error) {
  console.error(error)
  throw new Error("Something went wrong")
 }
}

export async function createCategory(name: string) {
 try {
  const session = await authSession()

  if (!session) {
   throw new Error("Unauthorized")
  }

  const res = await prisma.category.create({
   data: {
    name,
    userId: session.user.id
   }
  })

  return res
 } catch (error) {
  console.error(error)
  throw new Error("Something went wrong")
 }
}

export async function updateCategory(category: CategoryProps) {
 try {
  const session = await authSession()

  if (!session) {
   throw new Error("Unauthorized")
  }

  const res = await prisma.category.update({
   where: {
    id: category.id
   },
   data: {
    name: category.name
   }
  })

  return res
 } catch (error) {
  console.error(error)
  throw new Error("Something went wrong")
 }
}

export async function removeCategory(id: string) {
 try {
  const session = await authSession()

  if (!session) {
   throw new Error("Unauthorized")
  }

  const res = await prisma.category.delete({
   where: { id }
  })

  return res
 } catch (error) {
  console.error(error)
  throw new Error("Something went wrong")
 }
}