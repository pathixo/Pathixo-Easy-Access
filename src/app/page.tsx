import { CyberPortal } from "@/components/public/CyberPortal";
import { getActiveProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Pathixo — Official Event & Product Hub",
  description:
    "Explore Pathixo platforms, Vakxo voice-native AI dev agent, krocPDF private document suite, and participate in our Spin & Win lucky draw.",
};

export default async function HomePage() {
  const products = await getActiveProducts();
  return <CyberPortal products={products} />;
}
