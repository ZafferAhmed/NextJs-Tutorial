"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import React from "react";

const NewsArticle = () => {
  const pathName = usePathname();
  const searchParams = useSearchParams();

  const articleId = pathName.split("/").pop();
  const lang = searchParams.get("lang") || "en" || "fr" || "es";

  const navLinks = [
    { name: "English", href: `/articles/${articleId}?lang=en`, value: "en" },
    { name: "French", href: `/articles/${articleId}?lang=fr`, value: "fr" },
    { name: "Spanish", href: `/articles/${articleId}?lang=es`, value: "es" },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold">News Article {articleId}</h1>
      <p>Reading news article about breaking news in {lang}.</p>

      <div className="flex gap-4 mt-4">
        {navLinks.map((link) => {
          const isActive =
            pathName.startsWith("/articles/id") && lang === link.value;

          return (
            <Link
              key={link.name}
              href={link.href}
              className={isActive ? "font-bold" : "text-blue-500"}
            >
              {link.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default NewsArticle;
