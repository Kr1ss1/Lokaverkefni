import { Link } from "react-router";
import { useFetch } from "../hooks/Fetch";
import type { MenuData } from "../types/types";
import MenuCard from "../components/MenuCard";
import QuoteBox from "../components/QuoteBox";

export default function Home() {
  const { data, loading, error } = useFetch<MenuData>("/data/menu.json");

  return (
    <>
      <section className="hero">
        <h1>Nordic Bites</h1>
        <p className="slogan">Góður matur – góð stund</p>
        <Link to="/matsedill" className="button">Skoða matseðil</Link>
      </section>

      <section>
        <h2>Velkomin</h2>
        <p>
          Nordic Bites er notalegur veitingastaður í hjarta Reykjavíkur þar sem
          við eldum úr fersku, íslensku hráefni.
        </p>
      </section>

      <section>
        <h2>Sýnishorn af matseðli</h2>
        {loading && <p>Hleð...</p>}
        {error && <p className="error">Villa við að sækja matseðil.</p>}
        <div className="grid">
          {data?.menuItems.slice(0, 3).map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section>
        <h2>Tilvitnun dagsins</h2>
        <QuoteBox />
      </section>
    </>
  );
}
