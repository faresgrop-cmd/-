import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Criteria } from '@/components/criteria'
import { Process } from '@/components/process'
import { SiteFooter } from '@/components/site-footer'
import { Evaluator } from '@/components/evaluator'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Criteria />
        <Process />
        <Evaluator />
      </main>
      <SiteFooter />
    </>
  )
}
