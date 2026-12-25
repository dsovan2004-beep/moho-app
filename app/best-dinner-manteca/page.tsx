import MealGuide, { mealGuidePageMetadata } from '@/app/components/MealGuide'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const generateMetadata = () => mealGuidePageMetadata('best-dinner-manteca')

export default function Page() {
  return <MealGuide slug="best-dinner-manteca" />
}
