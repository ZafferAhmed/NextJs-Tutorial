"use client";

import { useAuth, useUser } from "@clerk/nextjs";
import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  //   const { isLoaded, userId, sessionId, getToken } = useAuth();

  const { isLoaded, isSignedIn, user } = useUser();

  if (!isLoaded || !isSignedIn) {
    return null;
  }

  if (count < 0) {
    alert("Count cannot be negative");
    setCount(0);
  }

  return (
    <>
      <div className="flex gap-4 items-center">
        <p>Count: {count}</p>
        <button
          className="bg-green-400 px-4 py-2 rounded-lg cursor-pointer"
          onClick={() => setCount(count + 1)}
        >
          +
        </button>
        <button
          className="bg-red-400 px-4 py-2 rounded-lg cursor-pointer"
          onClick={() => setCount(count - 1)}
        >
          -
        </button>
      </div>
    </>
  );
};

export default Counter;
