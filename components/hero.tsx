import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const SCORE = 82

export function Hero() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-12 px-6 pb-20 pt-16 md:pt-24">
      <div className="flex max-w-2xl flex-col gap-6">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Arabic AI Evaluation</p>
        <h1 className="text-balance text-4xl font-bold leading-tight md:text-6xl md:leading-tight">
          اعرف بالضبط كم تساوي إجابة الذكاء الاصطناعي.
        </h1>
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          معيار يقيس إجابات النماذج اللغوية بالعربية على ثلاثة محاور: الدقة، والفصاحة، والأمان. ثم يعطيك درجة واحدة
          واضحة مع سبب كل خصم.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="#start" className={cn(buttonVariants({ size: 'lg' }), 'h-11 px-5 text-base')}>
            قيّم إجابتك الأولى
          </Link>
          <Link
            href="#criteria"
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-5 text-base')}
          >
            اطّلع على المعايير
          </Link>
        </div>
      </div>

      <figure className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6 md:p-8">
        <figcaption className="flex items-center justify-between text-sm text-muted-foreground">
          <span>مثال: إجابة عن سؤال في الفقه الضريبي</span>
          <span className="font-mono text-foreground">
            <span className="text-3xl font-medium">{SCORE}</span>
            <span className="text-muted-foreground">/100</span>
          </span>
        </figcaption>
        <div
          role="meter"
          aria-label="درجة الإجابة"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={SCORE}
          className="ruler relative h-12 border-b-2 border-foreground"
        >
          <div
            className="absolute bottom-0 top-0 w-0.5 bg-accent animate-in slide-in-from-right-full duration-1000"
            style={{ right: `${SCORE}%` }}
          >
            <span className="absolute -top-2 left-1/2 size-3 -translate-x-1/2 rotate-45 bg-accent" />
          </div>
        </div>
        <div className="flex justify-between font-mono text-xs text-muted-foreground" aria-hidden="true">
          {[0, 20, 40, 60, 80, 100].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
      </figure>
    </section>
  )
}
