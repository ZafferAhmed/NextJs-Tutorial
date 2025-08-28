import React from "react";
import Form from "next/form";
const Search = () => {
  return (
    <>
      <Form action="/products-db" className="flex gap-2">
        <input
          name="query"
          type="text"
          placeholder="Search products"
          className="flex-1 px-4 rounded-lg border border-gray-300 bg-gray-400 focus:outline-normal"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none"
        >
          Submit
        </button>
      </Form>
    </>
  );
};

export default Search;
