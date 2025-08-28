"use client";
import { ClerkProvider, useUser } from "@clerk/nextjs";
import React, { useEffect } from "react";
import { db } from "./configs/db";
import { Users } from "./configs/schema";
import { eq } from "drizzle-orm";

const Provider = ({ children }) => {
  const { user } = useUser();

  const isNewUser = async () => {
    const result = await db
      .select()
      .from(Users)
      .where(eq(Users.email, user?.primaryEmailAddress?.emailAddress));
    console.log("result", result);
    if (!result[0]) {
      await db.insert(Users).values({
        name: user?.fullName,
        email: user?.primaryEmailAddress?.emailAddress,
        imageUrl: user?.imageUrl,
      });
    }
  };

  useEffect(() => {
    if (user) {
      user && isNewUser();
    }
  }, [user]);

  return (
    <>
      <ClerkProvider
        frontendApi="YOUR_FRONTEND_API"
        navigate={(to) => window.history.pushState(null, "", to)}
      >
        {children}
      </ClerkProvider>
    </>
  );
};

export default Provider;
