"use client";

import { useRouter } from "next/navigation";
import React from "react";

const OrderProduct = () => {
  const router = useRouter();
  const handleClick = () => {
    console.log("Order Placed");
    router.push("/");
  };
  return (
    <>
      <div className="text-center">
        <h1 className="text-4xl font-bold">Order Product</h1>
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer" onClick={handleClick}>Place Order</button>
      </div>
    </>
  );
};

export default OrderProduct;
