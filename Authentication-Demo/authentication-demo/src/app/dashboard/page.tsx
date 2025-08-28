import { auth, currentUser } from "@clerk/nextjs/server";
import React from "react";

const DashboardPage = async () => {
  const authobj = await auth();
  const userObj = await currentUser();
  console.log("userObj", userObj, "authobj", authobj);

  return (
    <>
      <div>
        <h1>Dashboard</h1>
      </div>
    </>
  );
};

export default DashboardPage;
