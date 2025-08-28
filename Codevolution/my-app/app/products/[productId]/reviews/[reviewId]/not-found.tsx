"use client";

import { usePathname } from "next/navigation";
import React from "react";

const NotFound = () => {
  const pathName = usePathname();
  const productId = pathName.split("/")[2];
  const reviewId = pathName.split("/")[4];
  return (
    <>
      <div>
        <h1 className="text-3xl font-bold`">
          Review {reviewId} not found for the product {productId}
        </h1>
      </div>
    </>
  );
};

export default NotFound;
