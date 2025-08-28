import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Provider from "./provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "AI Short Video Generator",
  description: "AI Short Video Generator",
};

/*************  ✨ Windsurf Command ⭐  *************/
/**
 * RootLayout component providing application-wide layout structure.
 *
 * Wraps the application with ClerkProvider for authentication and handles 
 * route redirections after sign-in and sign-up. Includes global font 
 * settings and styling using the Geist and Geist_Mono fonts. Also provides 
 * a Provider component to wrap child elements.
 *
 * @param {Object} props - Component properties.
 * @param {ReactNode} props.children - Children elements to be rendered
 * within the layout.
 */

/*******  fae48331-4206-43ac-8941-7598fc6ae601  *******/export default function RootLayout({ children }) {
  return (
    <>
      <ClerkProvider
        signInUrl={process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL}
        signUpUrl={process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL}
        afterSignInUrl="/dashboard"
        afterSignUpUrl="/dashboard"
      >
        <html lang="en">
          <body
            className={`${geistSans.variable} ${geistMono.variable} antialiased`}
          >
            <Provider>{children}</Provider>
          </body>
        </html>
      </ClerkProvider>
    </>
  );
}
