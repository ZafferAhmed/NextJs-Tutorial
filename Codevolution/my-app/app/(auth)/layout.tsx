"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const navLinks = [
  { name: "Register", href: "/register" },
  { name: "Login", href: "/login" },
  { name: "Forgot Password", href: "/forgot-password" },
];

const AuthLayout = ({ children }: AuthLayoutProps) => {
  const [input, setinput] = useState("");

  const pathName = usePathname();
  return (
    <>
      <div>
        <div>
          <input
            placeholder="Search..."
            className="border border-black p-1 rounded"
            type="text"
            value={input}
            onChange={(e) => setinput(e.target.value)}
          />
        </div>
        {navLinks.map((link) => {
          const isActive =
            pathName === link.href ||
            (pathName.startsWith(link.href) && link.href !== "/");
          return (
            <Link
              className={isActive ? "font-bold mr-4" : "text-blue-500 mr-4"}
              href={link.href}
              key={link.name}
            >
              {link.name}
            </Link>
          );
        })}
        {children}
      </div>
    </>
  );
};

export default AuthLayout;
