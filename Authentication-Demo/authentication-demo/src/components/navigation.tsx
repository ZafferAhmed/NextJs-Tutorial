import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignOutButton,
  SignUpButton,
} from "@clerk/nextjs";
import Link from "next/link";
import React from "react";

const Navigation = () => {
  return (
    <>
      <nav className="bg-[var(--background)] border-b border-[var(--foreground)]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0">
              <Link href="/" className="cursor-pointer">
                Next.js App
              </Link>
            </div>
            <div className="flex items-center gap-4 hover:cursor-pointer">
              <SignedOut>
                <SignInButton>
                  <button className="px-2 py-1 text-sm border rounded-md border-neutral-300 hover:bg-neutral-100 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700 cursor-pointer">
                    Sign In
                  </button>
                </SignInButton>
                <SignUpButton>
                  <button className="px-2 py-1 text-sm border rounded-md border-neutral-300 hover:bg-neutral-100 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700 cursor-pointer">
                    Sign Up
                  </button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <Link href="/user-profile">Profile</Link>
                <SignOutButton />
              </SignedIn>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navigation;
