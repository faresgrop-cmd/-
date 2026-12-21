import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ScoreMeter } from '@/components/score-meter'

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
        <ScoreMeter score={SCORE} label="درجة الإجابة" />
      </figure>
    </section>
  )
}
