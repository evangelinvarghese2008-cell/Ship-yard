"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="container">
      <section className="status" role="alert">
        <h1 className="status-title">Something went wrong</h1>
        <p className="status-copy">
          We could not load this page. Please try again.
        </p>
        <button className="status-button" type="button" onClick={() => reset()}>
          Try again
        </button>
      </section>
    </main>
  );
}
