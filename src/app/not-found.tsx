import Link from "next/link";
import { ArrowRight } from "../components/Icon";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center bg-transparent pt-40 pb-20">
      <div className="container-wide">
        <div className="max-w-xl border-l-2 border-lavender pl-8">
          <p className="font-display text-[14px] font-semibold uppercase tracking-[0.18em] text-lavender">
            Error 404
          </p>
          <h1 className="h1-text mt-4">Page not found</h1>
          <p className="body-lg mt-4">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
          </p>
          <Link href="/" prefetch={false} className="btn btn-primary btn-lg mt-8">
            Back to home
            <ArrowRight />
          </Link>
        </div>
      </div>
    </main>
  );
}
