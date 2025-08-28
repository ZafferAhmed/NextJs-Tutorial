import React from "react";

interface DocsProps {
  params: Promise<{ slug: string[] }>;
}

const Docs = async ({ params }: DocsProps) => {
  const slugs = (await params).slug;

  if (slugs.length > 1) {
    return (
      <h1 className="text-3xl font-semibold">
        Viewing docs for {slugs[0]} and {slugs[1]}
      </h1>
    );
  } else if (slugs.length === 1) {
    return (
      <h1 className="text-3xl font-semibold">Viewing docs for {slugs[0]}</h1>
    );
  }

  return (
    <>
      <h1 className="text-3xl font-semibold">Viewing docs for all features</h1>
    </>
  );
};

export default Docs;
