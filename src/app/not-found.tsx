import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <Image
            src="/logo.png"
            alt="The Carry Collective"
            width={1920}
            height={1280}
            className="h-16 w-auto rounded"
          />
        </div>
        <h1 className="font-display text-6xl font-bold text-navy-ink mb-2">404</h1>
        <p className="text-xl font-semibold text-navy-deep mb-2">Page not found</p>
        <p className="text-ink/60 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="px-6 py-3 rounded-full bg-rust text-white font-semibold hover:bg-rust-deep shadow-lg shadow-rust/25 transition"
          >
            Go Home
          </Link>
          <Link
            href="/blog"
            className="px-6 py-3 rounded-full border border-tan text-navy-deep font-semibold hover:bg-white/70 transition"
          >
            Browse the Articles
          </Link>
        </div>
      </div>
    </div>
  );
}
