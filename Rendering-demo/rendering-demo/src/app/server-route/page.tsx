import { serverSideFunction } from "@/utils/server-utils";
import React from "react";
import ImageSlider from "../components/imageSlider";

const ServerRoute = () => {
  const result = serverSideFunction();
  return (
    <>
      <div>
        <h1>Server Route: {result}</h1>
        <ImageSlider />
      </div>
    </>
  );
};

export default ServerRoute;
