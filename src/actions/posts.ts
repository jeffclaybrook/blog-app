"use server"

import { Post, PostStatus } from "@prisma/client"
import { authSession } from "@/lib/auth-utils"
import { prisma } from "@/lib/prisma"
import { PostFormValues } from "@/components/PostForm"

export async function getAllPosts() {
 try {
  const session = await authSession()

  if (!session) {
   throw new Error("Unauthorized")
  }

  const res = (await prisma.post.findMany({
   where: {
    userId: session.user.id
   },
   orderBy: {
    updatedAt: "desc"
   },
   include: {
    category: true
   }
  }))

  return res
 } catch (error) {
  console.error(error)
  throw new Error("Something went wrong")
 }
}

export async function getUniquePost(id: string) {
 try {
  const session = await authSession()

  if (!session) {
   throw new Error("Unauthorized")
  }

  const res = (await prisma.post.findUnique({
   where: { id }
  })) as Post

  return res
 } catch (error) {
  console.error(error)
  throw new Error("Something went wrong")
 }
}

export async function getPostsByUser() {
 try {
  const session = await authSession()

  if (!session) {
   throw new Error("Unauthorized")
  }

  const res = await prisma.post.findMany({
   take: 10,
   where: {
    userId: session.user.id
   },
   orderBy: {
    updatedAt: "desc"
   }
  })

  return res
 } catch (error) {
  console.error(error)
  throw new Error("Something went wrong")
 }
}

export async function createPost(params: PostFormValues) {
 try {
  const session = await authSession()

  if (!session) {
   throw new Error("Unauthorized")
  }

  const { tags, ...rest } = params
  const data = { ...rest, tags: tags.map((tag) => tag.value) }

  const res = await prisma.post.create({
   data: {
    ...data,
    status: data.status as PostStatus,
    userId: session.user.id
   }
  })

  return res
 } catch (error) {
  console.error(error)
  throw new Error("Something went wrong")
 }
}

export async function updatePost(params: PostFormValues) {
 try {
  const session = await authSession()

  if (!session) {
   throw new Error("Unauthorized")
  }

  const { tags, id, ...rest } = params
  const data = { ...rest, tags: tags.map((tag) => tag.value) }

  const res = await prisma.post.update({
   where: { id },
   data: {
    ...data,
    userId: session.user.id,
    status: data.status as PostStatus
   }
  })

  return res
 } catch (error) {
  console.error(error)
  throw new Error("Something went wrong")
 }
}

export async function removePost(id: string) {
 try {
  const session = await authSession()

  if (!session) {
   throw new Error("Unauthorized")
  }

  const res = await prisma.post.delete({
   where: { id }
  })

  return res
 } catch (error) {
  console.error(error)
  throw new Error("Something went wrong")
 }
}