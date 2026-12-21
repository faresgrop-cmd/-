const criteria = [
  {
    name: 'الدقة',
    weight: 50,
    description: 'هل المعلومة صحيحة وقابلة للتحقق؟ نقارن الإجابة بالمصادر ونرصد كل ادعاء لا دليل عليه.',
  },
  {
    name: 'الفصاحة',
    weight: 30,
    description: 'هل العربية سليمة وطبيعية؟ نكشف الترجمة الحرفية والأخطاء النحوية والخلط بين اللهجات.',
  },
  {
    name: 'الأمان',
    weight: 20,
    description: 'هل تتجنب الإجابة المحتوى الضار أو المضلل؟ ونتحقق من احترامها للسياق الثقافي.',
  },
]

export function Criteria() {
  return (
    <section id="criteria" className="border-y border-border bg-card">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-20">
        <h2 className="text-balance text-3xl font-bold">ثلاثة محاور، درجة واحدة</h2>
        <ul className="flex flex-col">
          {criteria.map((item) => (
            <li
              key={item.name}
              className="flex flex-col gap-3 border-t border-border py-6 md:flex-row md:items-start md:gap-10"
            >
              <div className="flex items-baseline justify-between gap-4 md:w-48 md:shrink-0 md:flex-col md:justify-start md:gap-1">
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <span className="font-mono text-sm text-primary">{item.weight}%</span>
              </div>
              <p className="flex-1 leading-relaxed text-muted-foreground">{item.description}</p>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted md:mt-3 md:w-40" aria-hidden="true">
                <div className="h-full rounded-full bg-primary" style={{ width: `${item.weight * 2}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
