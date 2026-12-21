import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-baseline gap-2 text-lg font-bold">
          معيار
          <span className="font-mono text-xs font-medium text-primary">AI</span>
        </Link>
        <nav aria-label="التنقل الرئيسي" className="flex items-center gap-6 text-sm">
          <Link href="#criteria" className="hidden text-muted-foreground hover:text-foreground sm:inline">
            المعايير
          </Link>
          <Link href="#process" className="hidden text-muted-foreground hover:text-foreground sm:inline">
            كيف يعمل
          </Link>
          <Link href="#start" className={cn(buttonVariants({ size: 'lg' }), 'px-4')}>
            ابدأ التقييم
          </Link>
        </nav>
      </div>
    </header>
  )
}
