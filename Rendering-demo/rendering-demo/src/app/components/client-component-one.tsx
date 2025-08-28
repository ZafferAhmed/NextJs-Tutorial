"use client";
import React, { useState } from "react";

const ClientComponentOne = ({children}: {children: React.ReactNode}) => {
  const [name, setName] = useState("Shaik");
  return (
    <>
      <div>
        <h1>Client Component One</h1>
        {children}
      </div>
    </>
  );
};

export default ClientComponentOne;
