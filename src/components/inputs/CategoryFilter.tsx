interface Category {
  id: number;
  name: string;
}

interface Props {
  categories: Category[];
  selected: number | undefined;
  onChange: (id: number | undefined) => void;
}

export default function CategoryFilter({
  categories,
  selected,
  onChange,
}: Props) {
  return (
    <select
      value={selected ?? ""}
      onChange={(e) =>
        onChange(
          e.target.value
            ? Number(e.target.value)
            : undefined
        )
      }
      className="border rounded-lg p-3"
    >
      <option value="">All Categories</option>

      {categories.map((c) => (
        <option key={c.id} value={c.id}>
          {c.name}
        </option>
      ))}
    </select>
  );
}