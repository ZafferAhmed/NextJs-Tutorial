"use client";

import React, { useOptimistic } from "react";
import Link from "next/link";
import { removeProduct } from "@/actions/product";
import Form from "next/form";

export interface Products {
  id: number;
  title: string;
  price: number;
  description: string | null;
}

const ProductDetail = ({ products }: { products: Products[] }) => {
  const [optimisticProducts, setOptimisticProducts] = useOptimistic(
    products,
    (currentProducts, productId) => {
      return currentProducts.filter((product) => product.id !== productId);
    }
  );

  const removeProductById = async (productId: number) => {
    setOptimisticProducts(productId);
    await removeProduct(productId);
  };

  return (
    <>
      <ul className="space-y-4 p-4">
        {optimisticProducts.map((product) => {
          return (
            <>
              <li
                className="bg-white shadow-md rounded-lg p-4 text-gray-700"
                key={product.id}
              >
                <Link
                  className="text-xl font-semibold"
                  href={`/products-db/${product.id}`}
                >
                  {product.title}
                </Link>
                <p>{product.description}</p>
                <p className="text-lg font-medium">${product.price}</p>
                <Form action={removeProductById.bind(null, product.id)}>
                  <button
                    type="submit"
                    className="px-4 py-2 mt-4 text-white bg-red-500 rounded-md hover:bg-red-600 cursor-pointer"
                  >
                    Delete
                  </button>
                </Form>
              </li>
            </>
          );
        })}
      </ul>
    </>
  );
};

export default ProductDetail;
