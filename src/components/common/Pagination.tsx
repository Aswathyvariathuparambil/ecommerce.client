interface Props {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  page,
  totalPages,
  onPageChange,
}: Props) {
  return (
    <div className="flex justify-center gap-2 mt-8">
      {Array.from(
        { length: totalPages },
        (_, index) => (
          <button
            key={index}
            onClick={() =>
              onPageChange(index + 1)
            }
            className={`px-4 py-2 rounded-lg ${
              page === index + 1
                ? "bg-black text-white"
                : "bg-gray-100"
            }`}
          >
            {index + 1}
          </button>
        )
      )}
    </div>
  );
}