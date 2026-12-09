import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-paper px-4">
      <div className="text-center max-w-md">
        <p className="font-display text-2xl font-bold text-navy-ink">Briden Advisory</p>
        <h1 className="font-display text-6xl font-bold text-navy-ink mt-8 mb-2">404</h1>
        <p className="text-xl font-semibold text-navy-deep mb-2">Page not found</p>
        <p className="text-ink-soft mb-8">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="px-6 py-3 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition"
          >
            Go Home
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-md border border-line text-navy-deep font-semibold hover:bg-mist transition"
          >
            Contact
          </Link>
        </div>
      </div>
    </main>
  );
}
