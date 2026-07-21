"use client"

import { useState } from "react"
import Link from "next/link"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { AuthLayout } from "@/components/auth-layout"
import { login } from "@/app/actions/auth/login"

import { LoginSchema } from "@/schemas"

type LoginFormValues = z.infer<typeof LoginSchema>

export function LoginForm() {
  const [showTwoFactor, setShowTwoFactor] = useState(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
      code: "",
    },
  })

  async function onSubmit(data: LoginFormValues) {
    setIsLoading(true)
    
    try {
      const result = await login(data)

      if (result?.error) {
        toast.error(result.error)
        setIsLoading(false)
        return
      }

      if (result?.twoFactor) {
        setShowTwoFactor(true)
        setIsLoading(false)
        return
      }

      toast.success("Signed in successfully")
      window.location.assign("/dashboard")
    } catch {
      toast.error("Something went wrong. Please try again.")
      setIsLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Sign In to Sanctuary"
      description="Enter your credentials to access your private specimen vault"
      quote="Every living specimen in our sanctuary represents the pinnacle of genetic selection and meticulous care."
      quoteAuthor="Master Breeder Sakai"
      alternateLink={{ text: "Create Account", href: "/register" }}
    >
      <div className="grid gap-6">
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid gap-4">
            {showTwoFactor && (
              <div className="grid gap-4 justify-items-center">
                <Label htmlFor="code" className="text-center text-[10px] tracking-[0.2em] uppercase text-amber-200/80">Two-Factor Code</Label>
                <Controller
                  control={form.control}
                  name="code"
                  render={({ field }) => (
                    <InputOTP
                      maxLength={6}
                      disabled={isLoading}
                      value={field.value}
                      onChange={field.onChange}
                    >
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  )}
                />
                {form.formState.errors.code && (
                  <p className="text-[0.75rem] font-light text-red-400">
                    {form.formState.errors.code.message}
                  </p>
                )}
                <p className="text-xs text-white/40 text-center font-light">
                  Enter the 6-digit code from your authenticator app.
                </p>
              </div>
            )}
            {!showTwoFactor && (
              <>
                <div className="grid gap-2">
                  <Label htmlFor="email" className="text-[10px] tracking-[0.2em] uppercase text-white/70">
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
                    className={`bg-zinc-950/80 border-white/15 focus-visible:ring-amber-300/30 focus-visible:border-amber-300/60 text-white placeholder:text-white/20 h-11 text-xs rounded-none transition-all ${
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
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-[10px] tracking-[0.2em] uppercase text-white/70">
                      Password
                    </Label>
                    <Link
                      href="/forgot-password"
                      className="text-[10px] tracking-wider text-amber-200/70 hover:text-amber-100 transition-colors uppercase"
                    >
                      Forgot?
                    </Link>
                  </div>

                  <Input
                    id="password"
                    placeholder="••••••••"
                    type="password"
                    autoCapitalize="none"
                    autoComplete="current-password"
                    autoCorrect="off"
                    disabled={isLoading}
                    {...form.register("password")}
                    className={`bg-zinc-950/80 border-white/15 focus-visible:ring-amber-300/30 focus-visible:border-amber-300/60 text-white placeholder:text-white/20 h-11 text-xs rounded-none transition-all ${
                      form.formState.errors.password ? "border-red-500/50" : ""
                    }`}
                  />
                  {form.formState.errors.password && (
                    <p className="text-[0.75rem] font-light text-red-400">
                      {form.formState.errors.password.message}
                    </p>
                  )}
                </div>
              </>
            )}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 border border-amber-300/40 bg-amber-300/10 text-amber-100 hover:bg-amber-300/20 text-[11px] tracking-[0.3em] uppercase transition-all duration-300 rounded-none shadow-none mt-2"
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin text-amber-200" />}
              {showTwoFactor ? "Confirm Code" : "Sign In to Vault"}
            </Button>
          </div>
        </form>
      </div>

      <p className="px-8 text-center text-xs text-white/50 font-light">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="text-amber-200/90 hover:text-amber-100 transition-colors uppercase text-[10px] tracking-wider"
        >
          Create Account
        </Link>
      </p>

      <p className="px-8 text-center text-[9px] text-white/30 font-light leading-relaxed">
        By continuing, you agree to our{" "}
        <Link href="/terms" className="hover:text-white/60 transition-colors">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="hover:text-white/60 transition-colors">
          Privacy Policy
        </Link>
        .
      </p>
    </AuthLayout>
  )
}
