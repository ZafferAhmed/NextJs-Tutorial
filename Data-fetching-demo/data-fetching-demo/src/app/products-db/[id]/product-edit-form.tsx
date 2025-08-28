"use client";
import { createProduct, editProduct, FormState } from "@/actions/product";
import React, { useActionState } from "react";
import { Products } from "@/app/products-db/page";

const EditProductForm = ({ product }: { product: Products }) => {
  const initialState: FormState = {
    errors: {},
  };

  const editProductWithId = editProduct.bind(null, product.id);

  const [state, formAction, isPending] = useActionState(
    editProductWithId,
    initialState
  );

  return (
    <>
      <div className="flex flex-col mx-auto max-w-xl justify-center h-screen">
        <h1 className="text-3xl font-extrabold mb-4 text-white">Add Product</h1>
        <form action={formAction} className="p-4 space-y-4 max-w-96">
          <div>
            <label className="text-white">
              Title
              <input
                type="text"
                className="block w-full p-2 text-black bg-white border rounded"
                name="title"
                defaultValue={product.title}
              />
            </label>
            {state.errors.title && (
              <p className="text-red-500">{state.errors.title}</p>
            )}
          </div>
          <div>
            <label className="text-white">
              Price
              <input
                type="number"
                className="block w-full p-2 text-black bg-white border rounded"
                name="price"
                defaultValue={product.price}
              />
            </label>
            {state.errors.price && (
              <p className="text-red-500">{state.errors.price}</p>
            )}
          </div>
          <div>
            <label className="text-white">
              Description
              <textarea
                className="block w-full p-2 text-black bg-white border rounded"
                name="description"
                defaultValue={product.description ?? ""}
              />
            </label>
            {state.errors.description && (
              <p className="text-red-500">{state.errors.description}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="block w-full p-2 text-white bg-blue-500 rounded disabled:bg-gray-500"
          >
            Submit
          </button>
          {/* <SubmitButton /> */}
        </form>
      </div>
    </>
  );
};

export default EditProductForm;
