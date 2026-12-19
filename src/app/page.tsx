import { HomePageClient } from "@/components/HomePageClient";

export const revalidate = 3600;

export default function HomePage() {
  return <HomePageClient />;
}
