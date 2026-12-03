import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-cyan">404</p>
      <h1 className="mt-2 text-4xl font-semibold text-brand-navy">Page not found</h1>
      <p className="mt-3 max-w-md text-slate-600">The page you are looking for doesn&apos;t exist or has been moved.</p>
      <Link href="/" className="mt-8 inline-flex items-center rounded-full bg-brand-cyan px-6 py-3 font-medium text-brand-navy hover:bg-brand-cyan-dark">
        Back to Home
      </Link>
    </div>
  );
}
