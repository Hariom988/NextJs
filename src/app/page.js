import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>Welcome to Home page.</h1>
      <Link href={'/service'}>Services</Link>{" "}
      <Link href={'/blogs'}>Blogs</Link>{" "}
      <Link href={'/about'}>About</Link>{" "}
      <Link href={'/files'}>Files</Link>{" "}
    </>
  );
}
