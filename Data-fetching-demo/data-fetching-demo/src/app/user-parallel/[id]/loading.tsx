import React from "react";

const LoadingPage = () => {
  return (
    <>
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-24 w-24 border-b-4 border-t-4 border-blue-600"></div>
      </div>
    </>
  );
};

export default LoadingPage;
