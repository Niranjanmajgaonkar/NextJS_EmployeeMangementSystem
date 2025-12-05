export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-6">

      {/* 🌀 Beautiful Circle Spinner */}
      <div className="relative">
        <div className="h-12 w-12 rounded-full border-4 border-gray-300"></div>
        <div className="absolute top-0 left-0 h-12 w-12 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
      </div>

      {/* Skeleton Lines */}
      <div className="w-full max-w-md space-y-3 animate-pulse">
        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
        <div className="h-4 bg-gray-300 rounded w-1/2"></div>
        <div className="h-4 bg-gray-300 rounded w-full"></div>
      </div>

      {/* Shimmer Bar */}
      <div className="relative overflow-hidden w-40 h-2 bg-gray-300 rounded">
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
      </div>
    </div>
  );
}
