import React from "react";

const LoadingPage = () => {
  return (
    <>
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin text-white rounded-full h-12 w-12 border-b-4 border-t-4 border-blue-600"></div>
      </div>
    </>
  );
};

export default LoadingPage;
