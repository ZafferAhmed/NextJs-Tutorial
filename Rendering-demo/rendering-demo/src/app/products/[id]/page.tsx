import React from "react";

interface ProductDetailsProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }];
}

const ProductDetails = async (params: ProductDetailsProps) => {
  const resolvedParams = await params.params;
  const { id } = resolvedParams;
  
  return (
    <div>
      <h1>
        Product {id} Details rendered at {new Date().toLocaleTimeString()}
      </h1>
    </div>
  );
};

export default ProductDetails;