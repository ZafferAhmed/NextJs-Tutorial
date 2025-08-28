import { getProduct } from "@/app/prisma-db";
import React from "react";
import EditProductForm from "./product-edit-form";
import { Products } from "@/app/products-db/page";
import { notFound } from "next/navigation";


const EditProductPage = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  const product: Products | null = await getProduct(parseInt(id));

  if(!product){
    notFound();

  }
  return (
    <>
      <EditProductForm product={product} />
    </>
  );
};

export default EditProductPage;
