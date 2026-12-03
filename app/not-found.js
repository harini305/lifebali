import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="not-found-name">Life in Amed</p>
      <h1>This path leads back to the sea.</h1>
      <p>The page you asked for is not here, but the hotel is only one click away.</p>
      <Link className="button button-light" href="/" prefetch={false}>
        Return home
      </Link>
    </main>
  );
}
