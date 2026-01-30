import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "./auth"

export async function authSession() {
 try {
  const session = auth.api.getSession({ headers: await headers() })

  if (!session) {
   throw new Error("Unauthorized")
  }

  return session
 } catch (error) {
  console.error(error)
  throw new Error("Authentication failed")
 }
}

export async function requireAuth() {
 const session = await authSession()

 if (!session) {
  redirect("/sign-in")
 }

 return session
}

export async function requireNoAuth() {
 const session = await authSession()

 if (session) {
  redirect("/")
 }
}