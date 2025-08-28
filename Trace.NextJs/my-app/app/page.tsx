import Image from "next/image";
import Link from "next/link";
import Productcard from "./components/ProductCard/Productcard";

export default function Home() {
  return (
    <>
      <main className="flex flex-col items-center justify-between">
        <h1>Hello World !</h1>
        <Link href="/users">User</Link>
        <Productcard />
      </main>
    </>
  );
}
