import MealGuide, { mealGuidePageMetadata } from '@/app/components/MealGuide'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const generateMetadata = () => mealGuidePageMetadata('best-pizza-mountain-house')

export default function Page() {
  return <MealGuide slug="best-pizza-mountain-house" />
}
