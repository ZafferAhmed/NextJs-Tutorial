/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useTheme } from "../components/theme-provider";
import ImageSlider from "../components/imageSlider";
import { clientSideFunction } from "@/utils/client-utils";

const ClientRoute = () => {

  const result = clientSideFunction();

  const theme = useTheme();
  // const settings = {
  //   dots: true,
  //   infinite: true,
  //   speed: 100,
  //   slidesToShow: 1,
  //   slidesToScroll: 1,
  // };
  return (
    <>
      <div>
        <h1>Client Route: {result}</h1>
      </div>
      <h1 style={{ color: theme.colors.primary }}>Client Route : </h1>
      {/* <div className="image-slider-container">
        <Slider {...settings}>
          <div>
            <img
              alt="image1"
              src="https://images.unsplash.com/photo-1755845711249-32cfcdcabfeb?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            />
          </div>
          <div>
            <img
              alt="image2"
              src="https://images.unsplash.com/photo-1755352728634-c0fbda74bb76?q=80&w=1674&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            />
          </div>
          <div>
            <img
              alt="image3"
              src="https://images.unsplash.com/photo-1755374976691-bee0aaba4be3?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            />
          </div>
          <div>
            <img
              alt="image4"
              src="https://plus.unsplash.com/premium_photo-1755612016361-ac40fcd724e3?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            />
          </div>
        </Slider>
      </div> */}
    </>
  );
};

export default ClientRoute;
