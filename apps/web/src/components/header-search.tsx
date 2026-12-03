import { LocationSearch } from "@/components/location-search";
import { buildSearchPlaces } from "@/lib/location-search";

export async function HeaderSearch() {
  const places = await buildSearchPlaces();
  return <LocationSearch places={places} />;
}
