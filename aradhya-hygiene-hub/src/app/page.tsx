import Site from "@/components/site";
import { getPublicData } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
export const dynamic = "force-dynamic";
export const generateMetadata = () => pageMetadata("home");
export default async function HomePage() { return <Site data={await getPublicData()} />; }
