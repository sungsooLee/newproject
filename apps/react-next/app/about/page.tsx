import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="app-shell">
      <section className="app-container stack">
        <span className="c-badge">/about</span>
        <div className="panel stack">
          <h1>About Route</h1>
          <Link className="c-button c-button--ghost" href="/">
            Home
          </Link>
        </div>
      </section>
    </main>
  );
}
