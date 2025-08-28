import React from "react";
import Navbar from "../components/navbar";

const LandingPage = () => {
  return (
    <>
      <div className="flex flex-col w-full h-screen items-center p-2">
        <div className="w-full h-fit border">
          <Navbar />
        </div>
        <main className="w-full h-full flex flex-col items-center justify-center">
          <h1 className="text-2xl font-bold">Main Content</h1>
        </main>
      </div>
    </>
  );
};

export default LandingPage;
