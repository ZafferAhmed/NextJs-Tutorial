"use client";
import React, { useEffect } from "react";

const ErrorPage = ({ error }: { error: Error }) => {
  useEffect(() => {
    console.error(`Error: ${error.message}`);
  }, [error]);

  return (
    <>
      <div className="flex justify-center items-center h-screen">
        <div className="text-2xl font-bold text-red-600">
          Error Fetching Users Data
        </div>
      </div>
    </>
  );
};

export default ErrorPage;
