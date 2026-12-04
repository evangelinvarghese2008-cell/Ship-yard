import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ReviewsSection from "../../components/ReviewsSection";
import { getProduct, products } from "../../data/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return { title: "Product not found | ShipYard" };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.tagline,
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <main className="container">
      <Link href="/" className="back-link">← Back to catalog</Link>
      <Suspense fallback={<p className="product-loading" role="status">Loading product…</p>}>
        <ProductDetails params={params} />
      </Suspense>
    </main>
  );
}

async function ProductDetails({ params }: ProductPageProps) {
  const { id } = await params;

  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <article className="detail">
        <div className="detail-art">
          <Image
            src={product.image}
            alt={product.name}
            width={600}
            height={450}
            loading="eager"
            className="detail-img"
            sizes="(max-width: 700px) 100vw, 50vw"
          />
        </div>

        <div className="detail-body">
          <span className="card-category">{product.category}</span>
          <h1 className="detail-name">{product.name}</h1>
          <p className="detail-tagline">{product.tagline}</p>
          <span className="detail-price">${product.price}</span>
          <p className="detail-desc">{product.description}</p>

          <h2 className="detail-specs-title">Specs</h2>
          <ul className="detail-specs">
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        </div>
      </article>

      <ReviewsSection productName={product.name} />
    </>
  );
}
