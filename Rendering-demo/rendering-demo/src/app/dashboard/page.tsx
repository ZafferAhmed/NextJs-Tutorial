"use client";

import React, { useState } from "react";

const Dashboard = () => {
  const [name, setName] = useState("Shaik");
  console.log("Dashboard client component");

  return (
    <>
      <div>
        <h1>Dashboard Page</h1>
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <p>Hello, {name}!</p>
      </div>
    </>
  );
};

export default Dashboard;
