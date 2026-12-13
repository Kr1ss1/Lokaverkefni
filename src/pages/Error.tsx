import { Link } from "react-router";

export default function ErrorPage() {
  return (
    <section className="not-found">
      <h1>404 – Síða fannst ekki</h1>
      <p>Því miður er þessi síða ekki til.</p>
      <Link to="/" className="button">Fara á forsíðu</Link>
    </section>
  );
}
