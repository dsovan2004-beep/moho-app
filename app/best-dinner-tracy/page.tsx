import MealGuide, { mealGuidePageMetadata } from '@/app/components/MealGuide'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const generateMetadata = () => mealGuidePageMetadata('best-dinner-tracy')

export default function Page() {
  return <MealGuide slug="best-dinner-tracy" />
}
