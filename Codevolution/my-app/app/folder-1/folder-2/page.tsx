import Link from "next/link";
import React from "react";

const Folder2 = () => {
  return (
    <>
      <div>
        <h1 className="text-4xl font-bold">F2 Page</h1>
        <Link className="text-blue-500 cursor-pointer hover:underline" href="/folder-4">F4</Link>
      </div>
    </>
  );
};

export default Folder2;
