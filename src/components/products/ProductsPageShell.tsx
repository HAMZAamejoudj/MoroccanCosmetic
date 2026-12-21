import type { SiteLocale } from "@/i18n/locale";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductsPageContent, { type ProductMeta } from "@/components/products/ProductsPageContent";
import { getAllProducts } from "@/lib/products";

export default function ProductsPageShell({ locale }: { locale: SiteLocale }) {
  // Small lookup (code, INCI, category) built on the server so the page script stays light.
  const meta: Record<string, ProductMeta> = {};
  for (const p of getAllProducts(locale)) {
    meta[p.slug] = {
      sku: p.sku,
      inci: p.inciName,
      category: p.category,
      categoryName: p.categoryName,
    };
  }
  return (
    <div className="relative min-h-screen organic-texture bg-background text-foreground transition-colors duration-300">
      <Header />
      <ProductsPageContent meta={meta} />
      <Footer />
    </div>
  );
}
