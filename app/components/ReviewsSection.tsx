"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => <p className="reviews-loading" role="status">Loading reviews…</p>,
});

export default function ReviewsSection({
  productName,
}: {
  productName: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="reviews-section" aria-labelledby="reviews-heading">
      <h2 className="reviews-heading" id="reviews-heading">
        Customer reviews
      </h2>
      <p className="reviews-summary">
        Read sample feedback about the {productName}.
      </p>
      <button
        className="reviews-toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls={isOpen ? "product-reviews" : undefined}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? "Hide reviews" : "Read reviews"}
      </button>
      {isOpen && <Reviews />}
    </section>
  );
}
