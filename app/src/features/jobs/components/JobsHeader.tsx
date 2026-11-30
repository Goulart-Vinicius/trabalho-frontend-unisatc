import type { FC } from "react";

interface IJobsHeaderProps {
  counterLabel: string;
  showClearFilters: boolean;
  onClearFilters: () => void;
}

export const JobsHeader: FC<IJobsHeaderProps> = ({
  counterLabel,
  showClearFilters,
  onClearFilters,
}) => (
  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#e2e5e9] mb-6 sm:mb-8">
    <div>
      <span className="text-xs font-mono font-semibold text-[#0047ff] tracking-wide uppercase block mb-1">
        Index ao vivo
      </span>
      <h2
        id="jobs-title"
        className="text-2xl sm:text-3xl font-bold text-[#0e1013] tracking-tight"
      >
        Oportunidades em aberto
      </h2>
    </div>

    <div className="flex items-center justify-start sm:justify-end gap-3 w-full sm:w-auto">
      <span
        aria-live="polite"
        aria-atomic="true"
        className="text-xs font-mono text-[#5f6774] bg-[#e2e5e9]/50 px-2.5 py-1 rounded"
      >
        {counterLabel}
      </span>
      {showClearFilters ? (
        <button
          type="button"
          onClick={onClearFilters}
          className="text-xs font-medium text-[#0047ff] hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0047ff] rounded-xs"
        >
          Limpar filtros
        </button>
      ) : null}
    </div>
  </div>
);
