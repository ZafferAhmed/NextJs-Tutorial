import Link from "next/link";
import React from "react";

const ProductsList = () => {
  const productId = 100;
  return (
    <div className="p-4 text-center space-y-3">
      <Link href="/">Back to Home</Link>
      <h1 className="text-4xl font-bold">Products List</h1>
      <h2 className="text-3xl font-semibold">
        <Link href="/products/1">Products 1</Link>
      </h2>
      <h3 className="text-2xl">
        <Link href="/products/2">Products 2</Link>
      </h3>
      <h4 className="text-xl">
        <Link href="/products/3" replace>Products 3</Link>
      </h4>
      <h4 className="text-xl">
        <Link href={`/products/${productId}`}>Products 100</Link>
      </h4>
    </div>
  );
};

export default ProductsList;
