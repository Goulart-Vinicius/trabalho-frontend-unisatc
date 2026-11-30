import type { FC } from "react";

interface JobFiltersToggleBarProps {
  filteredCount: number;
  hasActiveFilters: boolean;
  onOpen: () => void;
  onClear: () => void;
}

export const JobFiltersToggleBar: FC<JobFiltersToggleBarProps> = ({
  filteredCount,
  hasActiveFilters,
  onOpen,
  onClear,
}) => {
  return (
    <div className="sm:hidden sticky top-20 z-30 mb-4 flex w-full items-center justify-between gap-2 bg-white/95 backdrop-blur-sm border border-[#e2e5e9] rounded-lg p-1.5 shadow-sm">
      <button
        type="button"
        onClick={onOpen}
        aria-label="Abrir filtros"
        className="flex-1 inline-flex items-center justify-between px-3 py-1.5 rounded-md text-xs font-medium text-[#0e1013] hover:bg-[#f4f5f7] transition-colors cursor-pointer"
      >
        <div className=" flex-1 inline-flex gap-2">
          <svg
            className="w-4 h-4 text-[#5f6774]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          <span>Filtros</span>
        </div>
        <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-[#0047ff] text-white text-[11px] font-mono font-semibold">
          {filteredCount}
        </span>
      </button>

      {hasActiveFilters ? (
        <button
          type="button"
          onClick={onClear}
          aria-label="Limpar filtros"
          title="Limpar filtros"
          className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#5f6774] hover:text-[#0e1013] hover:bg-[#f4f5f7] transition-colors cursor-pointer"
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      ) : null}
    </div>
  );
};
