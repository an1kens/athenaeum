import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="editorial-caption text-gold">404</p>
      <h1 className="mt-4 font-display text-4xl text-ivory">This door is locked</h1>
      <p className="mt-4 max-w-md text-beige/80">There is no room here. The guards suggest the Great Hall.</p>
      <Link href="/hall/" className="btn-outline mt-8">Back to the Great Hall</Link>
    </div>
  );
}
