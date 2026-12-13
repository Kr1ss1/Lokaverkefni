import { useSearchParams } from "react-router";
import { AnimatePresence } from "motion/react";
import { useFetch } from "../hooks/Fetch";
import type { MenuData } from "../types/types";
import MenuCard from "../components/MenuCard";
import CategoryFilter from "../components/CategoryFilter";

export default function Menu() {
  const { data, loading, error } = useFetch<MenuData>("/data/menu.json");
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("flokkur") ?? "";
  const search = searchParams.get("leit") ?? "";
  const sort = searchParams.get("rodun") ?? "";
  const vegetarianOnly = searchParams.get("graenmeti") === "ja";
  const withoutAllergen = searchParams.get("an") ?? "";

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    setSearchParams(params, { replace: true });
  }

  if (loading) return <p>Hleð matseðli...</p>;
  if (error || !data) return <p className="error">Ekki tókst að sækja matseðilinn.</p>;

  const allergens = [...new Set(data.menuItems.flatMap((item) => item.allergens))].sort();

  const filteredItems = data.menuItems
    .filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
    .filter((item) => !vegetarianOnly || item.vegetarian)
    .filter((item) => !withoutAllergen || !item.allergens.includes(withoutAllergen))
    .sort((a, b) => {
      if (sort === "verd-upp") return a.price - b.price;
      if (sort === "verd-nidur") return b.price - a.price;
      return 0;
    });

  const visibleCategories = data.categories
    .filter((c) => category === "" || c.id === category)
    .map((c) => ({
      ...c,
      items: filteredItems.filter((item) => item.category === c.id),
    }))
    .filter((c) => c.items.length > 0);

  return (
    <>
      <h1>Matseðill</h1>

      <div className="filters">
        <CategoryFilter
          categories={data.categories}
          selected={category}
          onChange={(value) => updateParam("flokkur", value)}
        />

        <div className="field">
          <label htmlFor="search">Leita eftir nafni</label>
          <input
            id="search"
            type="search"
            value={search}
            onChange={(e) => updateParam("leit", e.target.value)}
            placeholder="t.d. lax"
          />
        </div>

        <div className="field">
          <label htmlFor="sort">Raða eftir</label>
          <select id="sort" value={sort} onChange={(e) => updateParam("rodun", e.target.value)}>
            <option value="">Sjálfgefið</option>
            <option value="verd-upp">Verð: lægst fyrst</option>
            <option value="verd-nidur">Verð: hæst fyrst</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="allergen">Án ofnæmisvalds</label>
          <select
            id="allergen"
            value={withoutAllergen}
            onChange={(e) => updateParam("an", e.target.value)}
          >
            <option value="">Enginn valinn</option>
            {allergens.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

        <div className="checkbox">
          <input
            id="vegetarian"
            type="checkbox"
            checked={vegetarianOnly}
            onChange={(e) => updateParam("graenmeti", e.target.checked ? "ja" : "")}
          />
          <label htmlFor="vegetarian">Aðeins grænmetisréttir</label>
        </div>
      </div>

      {visibleCategories.length === 0 && (
        <p className="empty">Enginn réttur passar við leitina.</p>
      )}

      {visibleCategories.map((c) => (
        <section key={c.id}>
          <h2>{c.name}</h2>
          <div className="grid">
            <AnimatePresence mode="popLayout">
              {c.items.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </AnimatePresence>
          </div>
        </section>
      ))}
    </>
  );
}
