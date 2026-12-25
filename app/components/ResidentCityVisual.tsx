import CityPhoto from "./CityPhoto";
import type { PhotoCity } from "@/lib/city-photos";
export default function ResidentCityVisual({ city }: { city: string }) {
  return <CityPhoto city={city as PhotoCity} className="h-72 rounded-none" />;
}
