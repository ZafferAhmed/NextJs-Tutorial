import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";
import React from "react";

const page = () => {
  return (
    <>
      <div className="flex justify-center items-center h-screen">
        <Button>Click Me</Button>
        <div className="border border-red-500 p-5">
          <UserButton />
        </div>
      </div>
    </>
  );
};

export default page;
