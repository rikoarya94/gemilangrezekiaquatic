import Link from "next/link"
import { ArrowLeft, Sparkles } from "lucide-react"

interface AuthLayoutProps {
  children: React.ReactNode
  title: string
  description: string
  quote: string
  quoteAuthor: string
  alternateLink: {
    text: string
    href: string
  }
}

export function AuthLayout({
  children,
  title,
  description,
  quote,
  quoteAuthor,
  alternateLink,
}: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0 bg-black text-white font-sans">
      <Link
        href={alternateLink.href}
        className="absolute right-6 top-6 z-30 text-[10px] tracking-[0.3em] uppercase border border-amber-300/30 px-5 py-2.5 text-amber-200/90 hover:bg-amber-300/10 hover:border-amber-300/60 transition-all duration-300"
      >
        {alternateLink.text}
      </Link>

      {/* Left side hero background */}
      <div className="relative hidden h-full flex-col p-12 text-white lg:flex border-r border-white/10 overflow-hidden justify-between bg-zinc-950 min-h-screen">
        <div className="absolute inset-0 bg-[radial-gradient(circle_600px_at_30%_30%,rgba(217,119,6,0.08),transparent)] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]" />

        <div className="relative z-20 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-[10px] tracking-[0.35em] uppercase text-amber-200/80 hover:text-amber-100 transition-colors">
            <ArrowLeft size={12} /> Return to Sanctuary
          </Link>
        </div>

        <div className="relative z-20 my-auto flex flex-col gap-6 max-w-md">
          <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.35em] uppercase text-amber-300/70">
            <Sparkles size={12} className="text-amber-300" /> Private Collector Access
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-light leading-tight tracking-tight text-amber-100/95">
            Gemilang Rezeki Aquatic
          </h2>
          <blockquote className="space-y-3 pt-4 border-t border-white/10">
            <p className="text-sm leading-relaxed text-white/70 font-light italic">&ldquo;{quote}&rdquo;</p>
            <footer className="text-[10px] tracking-[0.25em] uppercase text-amber-200/60">— {quoteAuthor}</footer>
          </blockquote>
        </div>

        <div className="relative z-20 text-[9px] tracking-[0.3em] uppercase text-white/30">
          © {new Date().getFullYear()} Gemilang Rezeki Aquatic. All Rights Reserved.
        </div>
      </div>

      {/* Right side form */}
      <div className="p-6 sm:p-12 w-full flex items-center justify-center bg-black min-h-screen">
        <div className="mx-auto flex w-full flex-col justify-center space-y-8 sm:w-[380px]">
          <div className="flex flex-col space-y-3 text-center items-center">
            <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">AUTHENTICATION</span>
            <h1 className="font-display text-3xl font-light text-white tracking-tight">{title}</h1>
            <p className="text-xs text-white/55 font-light leading-relaxed">{description}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}

