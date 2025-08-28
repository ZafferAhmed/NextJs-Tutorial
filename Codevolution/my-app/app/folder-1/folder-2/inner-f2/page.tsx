import Link from "next/link";
import React from "react";

const InnerFolder2 = () => {
  return (
    <>
      <div>
        <h1 className="text-4xl font-bold">Inner Folder 2 Page</h1>
      </div>
      <div>
        <Link className="text-blue-500 cursor-pointer hover:underline" href="/folder-5">F5</Link>
      </div>
    </>
  );
};

export default InnerFolder2;
