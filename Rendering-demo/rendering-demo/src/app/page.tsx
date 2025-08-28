import Link from "next/link";
import React from "react";

const Home = () => {
  return (
    <>
      <div>
        <h1>Rendering-demo</h1>
        <div style={{ display: "flex", gap: "2rem" }}>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/about">About</Link>
        </div>
      </div>
    </>
  );
};

export default Home;
