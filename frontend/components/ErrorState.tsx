interface Props {
  message?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  message = "Something went wrong. Please try again.",
  onRetry,
}: Props) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center space-y-4">
      <div className="text-4xl">⚠️</div>
      <div>
        <h3 className="text-lg font-semibold text-red-800">Analysis Failed</h3>
        <p className="text-sm text-red-600 mt-1">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-5 py-2 bg-red-700 text-white rounded-lg text-sm font-medium hover:bg-red-800 transition-colors"
        >
          Try again
        </button>
      )}
    </div>
  );
}
