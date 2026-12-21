import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAllPosts } from "@/lib/blog";
import { getAllProducts } from "@/lib/products";
import { SITE_LOGICAL_PATHS } from "@/lib/localeCatalog";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export async function generateStaticParams() {
  const staticParams = SITE_LOGICAL_PATHS.map((logicalPath) => ({
    slug: logicalPath === "/" ? [] : logicalPath.replace(/^\//, "").split("/"),
  }));

  const productParams = getAllProducts("en").map((product) => ({
    slug: ["products", product.slug],
  }));

  const blogParams = getAllPosts().map((post) => ({
    slug: ["blog", post.slug],
  }));

  return [...staticParams, ...productParams, ...blogParams];
}

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

/** Redirects legacy or manual `/en/...` requests to the canonical root English URLs. */
export default async function EnPrefixRedirectPage({ params }: PageProps) {
  const { slug } = await params;
  const target = slug && slug.length > 0 ? `/${slug.join("/")}/` : "/";
  redirect(target);
}
