import Link from "next/link";

export const metadata = { title: "Page not found | Weshanu Holdings" };

export default function NotFound() {
  return (
    <div className="wrap max-w-2xl py-20">
      <p className="font-display text-5xl text-teal">404</p>
      <h1 className="mt-3 text-4xl font-semibold">Page not found</h1>
      <p className="mt-4">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex flex-wrap gap-6 font-semibold">
        <Link className="btn" href="/">Return home</Link>
        <Link className="underline" href="/contact">Contact us</Link>
      </div>
    </div>
  );
}
