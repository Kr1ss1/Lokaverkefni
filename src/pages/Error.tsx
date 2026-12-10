import { Link } from "react-router";

export default function ErrorPage() {
  return (
    <section>
      <h1>404 – Síða fannst ekki</h1>
      <Link to="/">Fara á forsíðu</Link>
    </section>
  );
}
