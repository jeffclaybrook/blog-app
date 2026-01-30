import { requireNoAuth } from "@/lib/auth-utils"
import { SignInForm } from "@/components/SignInForm"

export default async function SignIn() {
 await requireNoAuth()

 return (
  <SignInForm />
 )
}