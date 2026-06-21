interface Props {
  message: string;
  onRetry: () => void;
}

export default function ErrorState({
  message,
  onRetry,
}: Props) {
  return (
    <div className="text-center py-20">
      <p className="text-red-500">
        {message}
      </p>

      <button
        onClick={onRetry}
        className="mt-4 px-5 py-2 bg-black text-white rounded-lg"
      >
        Retry
      </button>
    </div>
  );
}