import React, { Suspense } from "react";
import Product from "../components/product";
import Reviews from "../components/reviews";

const ProductReviewPage = () => {
  return (
    <>
      <div>
        <h1>Product Review Page</h1>
        <Suspense fallback={<div>Loading Product Details...</div>}>
          <Product />
        </Suspense>
        <Suspense fallback={<div>Loading Review Details...</div>}>
          <Reviews />
        </Suspense>
      </div>
    </>
  );
};

export default ProductReviewPage;
