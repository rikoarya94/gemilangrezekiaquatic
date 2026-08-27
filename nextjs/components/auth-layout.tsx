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
    <div className="relative flex min-h-screen flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0 bg-background text-foreground transition-colors duration-500 font-sans">
      <Link
        href={alternateLink.href}
        className="absolute right-6 top-6 z-30 text-[10px] tracking-[0.3em] uppercase border border-primary/30 px-5 py-2.5 text-primary/90 hover:bg-primary/10 hover:border-primary/60 transition-all duration-300"
      >
        {alternateLink.text}
      </Link>

      {/* Left side hero background */}
      <div className="relative hidden h-full flex-col p-12 text-foreground transition-colors duration-500 lg:flex border-r border-border overflow-hidden justify-between bg-background transition-colors duration-500 min-h-screen">
        <div className="absolute inset-0 bg-[radial-gradient(circle_600px_at_30%_30%,rgba(217,119,6,0.08),transparent)] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]" />

        <div className="relative z-20 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-[10px] tracking-[0.35em] uppercase text-primary/80 hover:text-primary transition-colors">
            <ArrowLeft size={12} /> Return to Sanctuary
          </Link>
        </div>

        <div className="relative z-20 my-auto flex flex-col gap-6 max-w-md">
          <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.35em] uppercase text-primary/70">
            <Sparkles size={12} className="text-primary" /> Private Collector Access
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-light leading-tight tracking-tight text-primary/95">
            Gemilang Rezeki Aquatic
          </h2>
          <blockquote className="space-y-3 pt-4 border-t border-border">
            <p className="text-sm leading-relaxed text-foreground transition-colors duration-500/70 font-light italic">&ldquo;{quote}&rdquo;</p>
            <footer className="text-[10px] tracking-[0.25em] uppercase text-primary/60">— {quoteAuthor}</footer>
          </blockquote>
        </div>

        <div className="relative z-20 text-[9px] tracking-[0.3em] uppercase text-foreground transition-colors duration-500/30">
          © {new Date().getFullYear()} Gemilang Rezeki Aquatic. All Rights Reserved.
        </div>
      </div>

      {/* Right side form */}
      <div className="p-6 sm:p-12 w-full flex items-center justify-center bg-background transition-colors duration-500 min-h-screen">
        <div className="mx-auto flex w-full flex-col justify-center space-y-8 sm:w-[380px]">
          <div className="flex flex-col space-y-3 text-center items-center">
            <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">AUTHENTICATION</span>
            <h1 className="font-display text-3xl font-light text-foreground transition-colors duration-500 tracking-tight">{title}</h1>
            <p className="text-xs text-foreground transition-colors duration-500/55 font-light leading-relaxed">{description}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}

