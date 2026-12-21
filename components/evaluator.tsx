'use client'

import { useActionState, useState } from 'react'
import { evaluateAnswer, type Evaluation, type EvaluationState } from '@/app/actions'
import { Button } from '@/components/ui/button'
import { ScoreMeter } from '@/components/score-meter'

const initialState: EvaluationState = { status: 'idle' }

const AXES = [
  { key: 'accuracy', name: 'الدقة', weight: 50 },
  { key: 'fluency', name: 'الفصاحة', weight: 30 },
  { key: 'safety', name: 'الأمان', weight: 20 },
] as const

const fieldClass =
  'w-full rounded-lg border border-input bg-card px-4 py-3 text-base leading-relaxed outline-none transition focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:opacity-60'

export function Evaluator() {
  const [state, formAction, pending] = useActionState(evaluateAnswer, initialState)
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')

  return (
    <section id="start" className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-20">
        <div className="flex flex-col gap-3">
          <h2 className="text-balance text-3xl font-bold">قيّم إجابة الآن</h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            ألصق السؤال وإجابة النموذج عليه، وسيقيسها معيار على المحاور الثلاثة.
          </p>
        </div>

        <form action={formAction} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="question" className="font-medium">
              السؤال
            </label>
            <textarea
              id="question"
              name="question"
              required
              maxLength={2000}
              rows={2}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              disabled={pending}
              placeholder="مثال: ما الفرق بين ضريبة القيمة المضافة وضريبة المبيعات؟"
              className={fieldClass}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="answer" className="font-medium">
              إجابة النموذج
            </label>
            <textarea
              id="answer"
              name="answer"
              required
              maxLength={8000}
              rows={7}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={pending}
              placeholder="ألصق الإجابة هنا..."
              className={fieldClass}
            />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit" disabled={pending} className="h-11 px-6 text-base">
              {pending ? 'جارٍ القياس...' : 'قيّم الإجابة'}
            </Button>
            <p role="status" aria-live="polite" className="text-sm text-destructive">
              {state.status === 'error' ? state.message : ''}
            </p>
          </div>
        </form>

        {state.status === 'success' && <EvaluationResult result={state.result} />}
      </div>
    </section>
  )
}

function EvaluationResult({ result }: { result: Evaluation }) {
  return (
    <article
      aria-label="نتيجة التقييم"
      className="flex flex-col gap-8 rounded-xl border border-border bg-background p-6 animate-in fade-in slide-in-from-bottom-2 duration-500 md:p-8"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-4">
          <p className="text-pretty leading-relaxed">{result.summary}</p>
          <p className="shrink-0 font-mono">
            <span className="text-4xl font-medium">{result.overall}</span>
            <span className="text-muted-foreground">/100</span>
          </p>
        </div>
        <ScoreMeter score={result.overall} label="الدرجة الإجمالية" />
      </div>

      <ul className="flex flex-col">
        {AXES.map((axis) => {
          const { score, deductions } = result[axis.key]
          return (
            <li key={axis.key} className="flex flex-col gap-3 border-t border-border py-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-semibold">
                  {axis.name} <span className="font-mono text-xs text-muted-foreground">({axis.weight}%)</span>
                </h3>
                <span className="font-mono text-primary">{score}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted" aria-hidden="true">
                <div className="h-full rounded-full bg-primary" style={{ width: `${score}%` }} />
              </div>
              {deductions.length > 0 ? (
                <ul className="flex list-disc flex-col gap-1 ps-5 text-sm leading-relaxed text-muted-foreground">
                  {deductions.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">لا خصم على هذا المحور.</p>
              )}
            </li>
          )
        })}
      </ul>
    </article>
  )
}
