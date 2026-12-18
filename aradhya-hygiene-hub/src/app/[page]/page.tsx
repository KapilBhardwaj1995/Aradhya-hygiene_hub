import { notFound } from "next/navigation";
import Site, { type SiteView } from "@/components/site";
import { getPublicData } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
const pages = ["products", "packages", "who-we-serve", "how-it-works", "contact", "privacy", "offers"];
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ page: string }>; searchParams: Promise<{ category?: string }> };
export async function generateMetadata({ params }: Props) { return pageMetadata((await params).page); }
export default async function ContentPage({ params, searchParams }: Props) {
  const { page } = await params;
  if (!pages.includes(page)) notFound();
  const data = await getPublicData();
  const { category } = await searchParams;
  const initialCategory = data.categories.some(c => c.id === category) ? category : "all";
  return <Site data={data} view={page as SiteView} initialCategory={initialCategory} />;
}
