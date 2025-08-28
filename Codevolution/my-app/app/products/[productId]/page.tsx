import React from "react";

interface ProductDetailsProps {
  params: Promise<{ productId: string }>;
}

export const generateMetadata = async ({ params }: ProductDetailsProps) => {
  const id = (await params).productId;
  const title = await new Promise((resolve) => {
    setTimeout(() => {
      resolve(`iPhone ${id}`);
    }, 100);
  });
  return {
    title: `Product ${title}`,
  };
};

const ProductDetails = async ({ params }: ProductDetailsProps) => {
  const productId = (await params).productId;
  return (
    <>
      <div>
        <h1 className="text-4xl font-bold">
          Details about the product {productId}
        </h1>
      </div>
    </>
  );
};

export default ProductDetails;
