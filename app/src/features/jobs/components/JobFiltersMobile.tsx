import { useState, type FC } from "react";
import { useJobsContext } from "../hooks/useJobsContext";
import { FilterGroup } from "../../../shared/ui/FilterGroup";
import { JobFiltersToggleBar } from "./JobFiltersToggleBar";
import { SearchBar } from "./SearchBar";

export const JobFiltersMobile: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    filteredJobs,
    selectedTypes,
    selectedAreas,
    areaOptions,
    typeOptions,
    hasActiveFilters,
    toggleType,
    toggleArea,
    clearFilters,
  } = useJobsContext();

  if (!isOpen) {
    return (
      <JobFiltersToggleBar
        filteredCount={filteredJobs.length}
        hasActiveFilters={hasActiveFilters}
        onOpen={() => setIsOpen(true)}
        onClear={clearFilters}
      />
    );
  }

  return (
    <div className="sticky top-20 z-30 sm:hidden">
      <aside
        aria-label="Filtros de vagas"
        className="absolute left-0 top-0 w-full max-h-[calc(100vh-6rem)] overflow-y-auto bg-white border border-[#e2e5e9] rounded-lg p-5 shadow-xl flex flex-col gap-6"
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#e2e5e9]">
          <span className="text-xs font-mono uppercase tracking-wider font-semibold text-[#0e1013]">
            Filtros
          </span>
          <div className="flex items-center gap-3">
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs text-[#0047ff] hover:underline cursor-pointer"
              >
                Limpar
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar filtros"
              className="inline-flex items-center justify-center w-7 h-7 rounded-md text-[#5f6774] hover:text-[#0e1013] hover:bg-[#f4f5f7] transition-colors cursor-pointer"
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
          </div>
        </div>

        <SearchBar />

        <FilterGroup
          label="Área de atuação"
          options={areaOptions}
          selected={selectedAreas}
          onToggle={toggleArea}
          showCount
        />

        <div className="h-px bg-[#e2e5e9]" aria-hidden="true" />

        <FilterGroup
          label="Regime de contratação"
          options={typeOptions}
          selected={selectedTypes}
          onToggle={toggleType}
          variant="primary"
        />
      </aside>
    </div>
  );
};
