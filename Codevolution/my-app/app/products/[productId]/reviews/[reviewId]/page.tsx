/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { notFound, redirect } from "next/navigation";
import { error } from "console";

interface ProductReviewIDProps {
  params: Promise<{
    productId: string;
    reviewId: string;
  }>;
}

function getRandomInt(count: number) {
  return Math.floor(Math.random() * count);
}

const ProductReviewID = async ({ params }: ProductReviewIDProps) => {
  const random = getRandomInt(2);

  if (random === 1) {
    // notFound();
    throw error("Error occured while fetching reviews");
  }

  const { productId, reviewId } = await params;

  if (parseInt(reviewId) > 5) {
    // notFound();
    redirect("/products");
  }

  return (
    <>
      <div>
        <h1 className="text-3xl font-bold`">
          Review {reviewId} about the product {productId}
        </h1>
      </div>
    </>
  );
};

export default ProductReviewID;
