import { Link, useParams } from "react-router";
import { useFetch } from "../hooks/Fetch";
import type { MenuData } from "../types/types";

export default function Dish() {
  const { id } = useParams();
  const { data, loading, error } = useFetch<MenuData>("/data/menu.json");

  if (loading) return <p>Hleð...</p>;
  if (error || !data) return <p className="error">Villa við að sækja matseðil.</p>;

  const item = data.menuItems.find((d) => d.id === Number(id));

  if (!item) {
    return (
      <section>
        <h1>Réttur fannst ekki</h1>
        <p className="error">Enginn réttur er til með númerið {id}.</p>
        <Link to="/matsedill">← Til baka á matseðil</Link>
      </section>
    );
  }

  const category = data.categories.find((c) => c.id === item.category);

  return (
    <article className="dish">
      <h1>{item.name}</h1>
      <p>{item.description}</p>
      <p className="price">{item.price.toLocaleString("is-IS")} kr.</p>
      <p>Flokkur: {category?.name}</p>
      <p>
        Ofnæmisvaldar:{" "}
        {item.allergens.length > 0 ? item.allergens.join(", ") : "Engir"}
      </p>
      <Link to="/matsedill">← Til baka á matseðil</Link>
    </article>
  );
}
