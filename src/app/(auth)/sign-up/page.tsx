import { requireNoAuth } from "@/lib/auth-utils"
import { SignUpForm } from "@/components/SignUpForm"

export default async function SignUp() {
 await requireNoAuth()

 return (
  <SignUpForm />
 )
}