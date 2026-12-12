import Link from "next/link";
import { ArrowRight } from "../components/Icon";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center bg-white pt-32 pb-20">
      <div className="container-wide">
        <div className="max-w-xl border-l-2 border-brand-ocean pl-8">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-brand-steel">
            Error 404
          </p>
          <h1 className="h1-text mt-4">Page not found</h1>
          <p className="body-lg mt-4">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
          </p>
          <Link href="/" className="btn btn-primary btn-lg mt-8">
            Back to home
            <ArrowRight />
          </Link>
        </div>
      </div>
    </main>
  );
}
