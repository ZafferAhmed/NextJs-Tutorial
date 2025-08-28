"use client";
import React, { useState } from "react";

const ClientComponentTwo = () => {
  const [name, setName] = useState("Shaik");
  return (
    <>
      <div>
        <h1>Client Component Two</h1>
      </div>
    </>
  );
};

export default ClientComponentTwo;
