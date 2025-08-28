import Link from "next/link";
import React from "react";

const Page = () => {
  return (
    <>
      <div className="text-center">
        <h1 className="text-4xl font-bold">This is Home</h1>
        <h2 className="text-3xl font-semibold">
          <Link href="/about">Move to About</Link>
        </h2>
        <h3 className="text-2xl font-semibold">
          <Link href="/articles/breaking-news-123?lang=en">
            Read in English
          </Link>
        </h3>
        <h3 className="text-2xl font-semibold">
          <Link href="/articles/breaking-news-123?lang=fr">Read in French</Link>
        </h3>
      </div>
    </>
  );
};

export default Page;
