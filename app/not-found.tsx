import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center pt-24">
      <div className="container-site text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-5 text-display-lg text-ink-50">Deze plaat staat niet in de set.</h1>
        <Button asChild size="lg" className="mt-10"><Link href="/">Terug naar home</Link></Button>
      </div>
    </section>
  );
}
