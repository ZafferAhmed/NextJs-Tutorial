"use client";
import React from "react";
import { useFormStatus } from "react-dom";

const SubmitButton = () => {
  const { pending } = useFormStatus();
  return (
    <>
      <div>
        <button
          type="submit"
          disabled={pending}
          className="block w-full p-2 text-white bg-blue-500 rounded disabled:bg-gray-500"
        >
          Submit
        </button>
      </div>
    </>
  );
};

export default SubmitButton;
