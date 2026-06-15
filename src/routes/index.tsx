import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '~/components/Hero'
import { Deals } from '~/components/sections/Deals'
import { CycleTracker } from '~/components/sections/CycleTracker'
import { BestSellers } from '~/components/sections/BestSellers'
import { CurrencyShowcase } from '~/components/sections/CurrencyShowcase'
import { FeedbackWall } from '~/components/sections/FeedbackWall'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <>
      <Hero />
      <Deals />
      <CycleTracker />
      <BestSellers />
      <CurrencyShowcase />
      <FeedbackWall />
    </>
  )
}
