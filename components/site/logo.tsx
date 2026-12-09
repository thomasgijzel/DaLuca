import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import logo from "@/public/logo/logo-allround-dj-licht.png";

/**
 * Brand logo. Source: public/logo/logo-allround-dj.png (grey subtitle, for light backgrounds).
 * The "-licht" variant has a light subtitle so it stays readable on the dark site.
 */
export function Logo({ className, eager = false }: { className?: string; eager?: boolean }) {
  return (
    <Link href="/" className={cn("inline-flex shrink-0 transition-opacity hover:opacity-85", className)}>
      <Image
        src={logo}
        alt="Rick Daluca, allround DJ"
        className="h-10 w-auto md:h-11"
        sizes="150px"
        loading={eager ? "eager" : "lazy"}
      />
    </Link>
  );
}
