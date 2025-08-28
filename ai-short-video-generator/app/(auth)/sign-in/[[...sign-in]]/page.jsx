import { SignIn } from "@clerk/nextjs";
import Image from "next/image";

export default function Page() {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 h-screen w-screen">
        <div className="flex items-center h-full justify-center">
          <Image
            src="/logo.jpeg"
            alt="logo"
            width={500}
            height={500}
            className="h-full w-2xl object-contain"
          />
        </div>
        <div className="flex items-center justify-center">
          <SignIn />
        </div>
      </div>
    </>
  );
}
