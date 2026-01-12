import Link from "next/link"
import { Leaf } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
              <Leaf className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold">Matcha Lover</span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <Link href="/cafes" className="hover:text-primary transition-colors">
              Find Cafes
            </Link>
            <Link href="/drinks" className="hover:text-primary transition-colors">
              Browse Drinks
            </Link>
          </nav>

          <p className="text-sm text-muted-foreground">Made with matcha love</p>
        </div>
      </div>
    </footer>
  )
}
