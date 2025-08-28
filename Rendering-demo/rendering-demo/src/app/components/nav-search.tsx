"use client";
import React, { useState } from "react";

const NavSearch = () => {
  console.log("NavSearch rendered");
  const [search, setSearch] = useState("");

  return (
    <>
      <div className="w-1/3">
        <input
          type="text"
          placeholder="Search"
          className="p-1 border rounded-lg w-full"
        />
      </div>
    </>
  );
};

export default NavSearch;
