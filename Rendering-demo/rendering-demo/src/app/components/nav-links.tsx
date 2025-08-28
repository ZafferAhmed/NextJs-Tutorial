import React from "react";

const NavLinks = () => {
  console.log('NavLinks rendered');
  
  return (
    <>
      <div className="flex">
        <ul className="flex justify-between gap-5">
          <li className="font-bold cursor-pointer hover:scale-105 transition easy-in-out duration-500">
            Home
          </li>
          <li className="font-bold cursor-pointer hover:scale-105 transition easy-in-out duration-500">
            About
          </li>
          <li className="font-bold cursor-pointer hover:scale-105 transition easy-in-out duration-500">
            Products
          </li>
          <li className="font-bold cursor-pointer hover:scale-105 transition easy-in-out duration-500">
            Contact
          </li>
        </ul>
      </div>
    </>
  );
};

export default NavLinks;
