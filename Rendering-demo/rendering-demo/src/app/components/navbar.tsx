import React from "react";
import NavLinks from "./nav-links";
import NavSearch from "./nav-search";

const Navbar = () => {
  console.log("Navbar rendered");

  return (
    <>
      <div className="flex justify-between p-3 items-center">
        <NavLinks />
        <NavSearch />
      </div>
    </>
  );
};

export default Navbar;
