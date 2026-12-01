import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center py-24">
      <div className="container-x text-center">
        <p className="font-display text-8xl font-extrabold text-brand-600">404</p>
        <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
        <p className="mt-3 text-ink-500">The page you are looking for has moved or doesn&apos;t exist.</p>
        <Link href="/" className="btn-primary mt-8"><ArrowLeft className="h-4 w-4" /> Back to home</Link>
      </div>
    </section>
  );
}
