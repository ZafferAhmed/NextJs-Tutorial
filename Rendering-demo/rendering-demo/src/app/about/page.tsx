import { cookies } from "next/headers";
import React from "react";

const About = async () => {
  const cookieStore = cookies();
  const theme = (await cookieStore).get("theme");
  console.log("theme", theme);
  console.log("About server component");
  return (
    <>
      <div>
        <h1>About Page {new Date().toString()}</h1>
      </div>
    </>
  );
};

export default About;
