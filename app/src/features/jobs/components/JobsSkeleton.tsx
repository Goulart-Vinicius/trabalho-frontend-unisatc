import type { FC } from "react";

export const JobsSkeleton: FC = () => {
  return (
    <output
      aria-label="Carregando vagas"
      className="block space-y-4 py-3 sm:py-4"
    >
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 animate-pulse"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-2 w-full sm:w-2/3">
              <div className="h-5 bg-gray-200 rounded w-3/4" />
              <div className="h-4 bg-gray-200 rounded w-1/2" />
            </div>
            <div className="h-6 bg-gray-200 rounded w-24 shrink-0" />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <div className="h-5 bg-gray-200 rounded w-20" />
            <div className="h-5 bg-gray-200 rounded w-24" />
            <div className="h-5 bg-gray-200 rounded w-16" />
          </div>
        </div>
      ))}
      <span className="sr-only">Carregando vagas...</span>
    </output>
  );
};
