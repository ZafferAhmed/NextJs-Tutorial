import Link from "next/link";
import React from "react";

const Folder1 = () => {
  return (
    <>
      <div>
        <h1 className="text-4xl font-bold">F1 page</h1>
        <div className="flex justify-around">
          <Link
            className="text-blue-500 cursor-pointer hover:underline"
            href="/folder-1/folder-2"
          >
            F2
          </Link>
          <Link
            className="text-purple-500 cursor-pointer hover:underline"
            href="/folder-3"
          >
            F3
          </Link>
          <Link
            className="text-emerald-500 cursor-pointer hover:underline"
            href="/folder-4"
          >
            F4
          </Link>
        </div>
      </div>
    </>
  );
};

export default Folder1;
