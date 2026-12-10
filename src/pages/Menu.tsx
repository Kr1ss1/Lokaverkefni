import { useFetch } from "../hooks/Fetch";
import type { MenuData } from "../types/types";
import MenuCard from "../components/MenuCard";

export default function Menu() {
  const { data, loading, error } = useFetch<MenuData>("/data/menu.json");

  if (loading) return <p>Hleð...</p>;
  if (error || !data) return <p>Villa við að sækja matseðil.</p>;

  return (
    <>
      <h1>Matseðill</h1>
      {data.categories.map((category) => (
        <section key={category.id}>
          <h2>{category.name}</h2>
          <div className="grid">
            {data.menuItems
              .filter((item) => item.category === category.id)
              .map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
          </div>
        </section>
      ))}
    </>
  );
}
