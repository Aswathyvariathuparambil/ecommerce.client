interface Props {
  minPrice?: number;
  maxPrice?: number;
  setMinPrice: (value?: number) => void;
  setMaxPrice: (value?: number) => void;
}

export default function PriceFilter({
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
}: Props) {
  return (
    <div className="flex gap-3">
      <input
        type="number"
        placeholder="Min"
        value={minPrice ?? ""}
        onChange={(e) =>
          setMinPrice(
            e.target.value
              ? Number(e.target.value)
              : undefined
          )
        }
        className="border rounded-lg p-3 w-full"
      />

      <input
        type="number"
        placeholder="Max"
        value={maxPrice ?? ""}
        onChange={(e) =>
          setMaxPrice(
            e.target.value
              ? Number(e.target.value)
              : undefined
          )
        }
        className="border rounded-lg p-3 w-full"
      />
    </div>
  );
}