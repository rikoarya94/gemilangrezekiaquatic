"use client"

import { useState } from "react"
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"
import { signIn } from "next-auth/react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AuthLayout } from "@/components/auth-layout"
import { registerUser } from "@/app/actions/auth/register"

import { RegisterFormSchema } from "@/schemas"

type RegisterFormValues = z.infer<typeof RegisterFormSchema>

export function RegisterForm() {
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const searchParams = useSearchParams()
  const router = useRouter()
  const callbackUrl = searchParams.get("callbackUrl")

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(RegisterFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  })

  async function onSubmit(data: RegisterFormValues) {
    setIsLoading(true)
    
    try {
      const result = await registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
      })

      if (result.error) {
        toast.error(result.error)
        setIsLoading(false)
        return
      }

      toast.success("Account created! Logging you in...")
      
      // Auto login after registration
      const signInResult = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      })

      if (signInResult?.error) {
        toast.error("Failed to auto-login. Please sign in manually.")
        router.push("/login")
        return
      }

      const referrer = document.referrer;
      const isSameHost = referrer.includes(window.location.host);
      const isNotAuthPage = !referrer.includes("/login") && !referrer.includes("/register");
      
      router.refresh();

      if (callbackUrl) {
        router.push(callbackUrl);
      } else if (window.history.length > 1 && isSameHost && isNotAuthPage) {
        router.back();
      } else {
        router.push("/user");
      }
    } catch {
      toast.error("Something went wrong. Please try again.")
      setIsLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Create Sanctuary Account"
      description="Enter your details below to register as a private collector"
      quote="Access rare specimens, private bloodlines, and direct concierge service reserved for connoisseurs."
      quoteAuthor="Gemilang Rezeki Vault"
      alternateLink={{ text: "Sign In", href: "/login" }}
    >
      <div className="grid gap-6">
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name" className="text-[10px] tracking-[0.2em] uppercase text-foreground transition-colors duration-500/70">
                Full Name
              </Label>
              <Input
                id="name"
                placeholder="John Doe"
                type="text"
                autoCapitalize="words"
                autoComplete="name"
                autoCorrect="off"
                disabled={isLoading}
                {...form.register("name")}
                className={`bg-background transition-colors duration-500/80 border-border focus-visible:ring-primary/30 focus-visible:border-primary/60 text-foreground transition-colors duration-500 placeholder:text-foreground transition-colors duration-500/20 h-11 text-xs rounded-none transition-all ${
                  form.formState.errors.name ? "border-red-500/50" : ""
                }`}
              />
              {form.formState.errors.name && (
                <p className="text-[0.75rem] font-light text-red-400">
                  {form.formState.errors.name.message}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email" className="text-[10px] tracking-[0.2em] uppercase text-foreground transition-colors duration-500/70">
                Email Address
              </Label>
              <Input
                id="email"
                placeholder="name@example.com"
                type="email"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect="off"
                disabled={isLoading}
                {...form.register("email")}
                className={`bg-background transition-colors duration-500/80 border-border focus-visible:ring-primary/30 focus-visible:border-primary/60 text-foreground transition-colors duration-500 placeholder:text-foreground transition-colors duration-500/20 h-11 text-xs rounded-none transition-all ${
                  form.formState.errors.email ? "border-red-500/50" : ""
                }`}
              />
              {form.formState.errors.email && (
                <p className="text-[0.75rem] font-light text-red-400">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password" className="text-[10px] tracking-[0.2em] uppercase text-foreground transition-colors duration-500/70">
                Password
              </Label>
              <Input
                id="password"
                placeholder="••••••••"
                type="password"
                autoCapitalize="none"
                autoComplete="new-password"
                autoCorrect="off"
                disabled={isLoading}
                {...form.register("password")}
                className={`bg-background transition-colors duration-500/80 border-border focus-visible:ring-primary/30 focus-visible:border-primary/60 text-foreground transition-colors duration-500 placeholder:text-foreground transition-colors duration-500/20 h-11 text-xs rounded-none transition-all ${
                  form.formState.errors.password ? "border-red-500/50" : ""
                }`}
              />
              {form.formState.errors.password && (
                <p className="text-[0.75rem] font-light text-red-400">
                  {form.formState.errors.password.message}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="confirmPassword" className="text-[10px] tracking-[0.2em] uppercase text-foreground transition-colors duration-500/70">
                Confirm Password
              </Label>
              <Input
                id="confirmPassword"
                placeholder="••••••••"
                type="password"
                autoCapitalize="none"
                autoComplete="new-password"
                autoCorrect="off"
                disabled={isLoading}
                {...form.register("confirmPassword")}
                className={`bg-background transition-colors duration-500/80 border-border focus-visible:ring-primary/30 focus-visible:border-primary/60 text-foreground transition-colors duration-500 placeholder:text-foreground transition-colors duration-500/20 h-11 text-xs rounded-none transition-all ${
                  form.formState.errors.confirmPassword ? "border-red-500/50" : ""
                }`}
              />
              {form.formState.errors.confirmPassword && (
                <p className="text-[0.75rem] font-light text-red-400">
                  {form.formState.errors.confirmPassword.message}
                </p>
              )}
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 text-[11px] tracking-[0.3em] uppercase transition-all duration-300 rounded-none shadow-none mt-2"
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin text-primary" />}
              Create Account
            </Button>
          </div>
        </form>
      </div>

      <p className="px-8 text-center text-xs text-foreground transition-colors duration-500/50 font-light">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-primary/90 hover:text-primary transition-colors uppercase text-[10px] tracking-wider"
        >
          Sign In
        </Link>
      </p>

      <p className="px-8 text-center text-[9px] text-foreground transition-colors duration-500/30 font-light leading-relaxed">
        By continuing, you agree to our{" "}
        <Link href="/terms" className="hover:text-foreground transition-colors duration-500/60 transition-colors">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="hover:text-foreground transition-colors duration-500/60 transition-colors">
          Privacy Policy
        </Link>
        .
      </p>
    </AuthLayout>
  )
}
