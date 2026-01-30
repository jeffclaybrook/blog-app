"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { authClient } from "@/lib/auth-client"
import { Button } from "./ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form"
import { Input } from "./ui/input"
import { Separator } from "./ui/separator"
import { Spinner } from "./ui/spinner"
import Link from "next/link"

const signUpFormSchema = z.object({
 email: z.email("Invalid email address"),
 password: z.string().min(3, "Passowrd is required"),
 confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
 message: "Passwords do not match",
 path: ["confirmPassword"]
})

type SignUpFormValues = z.infer<typeof signUpFormSchema>

export function SignUpForm() {
 const [isLoading, setIsLoading] = useState<boolean>(false)
 const router = useRouter()

 const form = useForm<SignUpFormValues>({
  resolver: zodResolver(signUpFormSchema),
  defaultValues: {
   email: "",
   password: "",
   confirmPassword: ""
  }
 })

 const onSubmit = async (values: SignUpFormValues) => {
  try {
   setIsLoading(true)
   await authClient.signUp.email({
    name: values.email,
    email: values.email,
    password: values.password,
    callbackURL: "/"
   }, {
    onSuccess: () => {
     router.push("/")
    },
    onError: (ctx) => {
     toast.error(ctx.error.message)
    }
   })
  } catch (error) {
   console.error(error)
  } finally {
   setIsLoading(false)
  }
 }

 const signInWithGithub = async () => {
  await authClient.signIn.social({
   provider: "github",
   callbackURL: "/"
  })
 }

 const signInWithGoogle = async () => {
  await authClient.signIn.social({
   provider: "google",
   callbackURL: "/"
  })
 }

 return (
  <Card className="w-full max-w-sm">
   <CardHeader>
    <CardTitle>Create an account to continue</CardTitle>
   </CardHeader>
   <CardContent>
    <Form {...form}>
     <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <FormField
       control={form.control}
       name="email"
       render={({ field }) => (
        <FormItem>
         <FormLabel>Email</FormLabel>
         <FormControl>
          <Input type="email" placeholder="Enter your email" {...field} />
         </FormControl>
         <FormMessage />
        </FormItem>
       )}
      />
      <FormField
       control={form.control}
       name="password"
       render={({ field }) => (
        <FormItem>
         <FormLabel>Password</FormLabel>
         <FormControl>
          <Input type="password" placeholder="Enter your password" {...field} />
         </FormControl>
         <FormMessage />
        </FormItem>
       )}
      />
      <FormField
       control={form.control}
       name="confirmPassword"
       render={({ field }) => (
        <FormItem>
         <FormLabel>Confirm password</FormLabel>
         <FormControl>
          <Input type="password" placeholder="Confirm password" {...field} />
         </FormControl>
         <FormMessage />
        </FormItem>
       )}
      />
      <Button type="submit" className="cursor-pointer">
       {isLoading ? <Spinner className="size-6" /> : "Sign Up"}
      </Button>
      <p>
       Already have an account?{" "}
       <Link href={"/sign-in"} className="text-blue-900">Sign Up</Link>
      </p>
      <Separator />
      <Button
       type="button"
       onClick={signInWithGithub}
       className="text-[13px] cursor-pointer"
      >
       Continue with GitHub
      </Button>
      <Button
       type="button"
       onClick={signInWithGoogle}
       className="text-[13px] cursor-pointer"
      >
       Continue with Google
      </Button>
     </form>
    </Form>
   </CardContent>
  </Card>
 )
}