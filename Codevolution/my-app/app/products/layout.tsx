import React from "react";

type ProductDetailsLayoutProps = {
  children: React.ReactNode;
};
const ProductDetailsLayout = ({ children }: ProductDetailsLayoutProps) => {
  return (
    <>
      <div>
        {children}
        <h2 className="text-3xl font-bold">Featured Products</h2>
      </div>
    </>
  );
};

export default ProductDetailsLayout;
