import { Link } from "react-router";
import type { MenuItem } from "../types/types";

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <article className="card">
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <p>{item.price.toLocaleString("is-IS")} kr.</p>
      <Link to={`/matsedill/${item.id}`}>Skoða rétt</Link>
    </article>
  );
}
