"use client"

import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  if (count < 0) {
    setCount(0);
  }

  return (
    <>
      <div className="text-center">
        <h3 className="text-2xl font-bold">Count : {count}</h3>
        <div className="flex gap-3">
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer"
            onClick={() => {
              setCount(count + 1);
            }}
          >
            Increment
          </button>
          <button
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded cursor-pointer"
            onClick={() => {
              setCount(count - 1);
            }}
          >
            Decrement
          </button>
        </div>
      </div>
    </>
  );
};

export default Counter;
