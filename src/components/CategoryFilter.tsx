import type { Category } from "../types/types";

interface CategoryFilterProps {
  categories: Category[];
  selected: string;
  onChange: (categoryId: string) => void;
}

export default function CategoryFilter({ categories, selected, onChange }: CategoryFilterProps) {
  return (
    <div className="field">
      <label htmlFor="category">Flokkur</label>
      <select id="category" value={selected} onChange={(e) => onChange(e.target.value)}>
        <option value="">Allir flokkar</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </div>
  );
}
