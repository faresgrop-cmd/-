const steps = [
  { title: 'ألصق السؤال والإجابة', body: 'من أي نموذج: محادثة، أو واجهة برمجية، أو منتجك الخاص.' },
  { title: 'يقيسها معيار', body: 'يمر كل محور بفحص مستقل، ويُسجَّل سبب كل نقطة مخصومة.' },
  { title: 'احصل على التقرير', body: 'درجة من 100 مع ملاحظات تستطيع أن تبني عليها مباشرة.' },
]

export function Process() {
  return (
    <section id="process" className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-20">
      <h2 className="text-balance text-3xl font-bold">كيف يعمل</h2>
      <ol className="grid gap-8 md:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.title} className="flex flex-col gap-3">
            <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="text-lg font-semibold">{step.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
