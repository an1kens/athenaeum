import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <p className="editorial-caption text-gold">404</p>
      <h1 className="mt-4 font-display text-4xl text-ivory">Lost in the museum</h1>
      <p className="mt-4 max-w-md text-beige/80">
        This gallery wing does not exist—perhaps it belongs to a future era.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Return home</Link>
      </Button>
    </div>
  );
}
