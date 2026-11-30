import { useEffect, type FC } from "react";
import { JobsProvider } from "../context/JobsProvider";
import { JobsContent } from "./JobsContent";
import { JobsHeader } from "./JobsHeader";
import { useJobsContext } from "../hooks/useJobsContext";

export const Jobs: FC = () => {
  const { filteredJobs, loading, error, hasActiveFilters, clearFilters } =
    useJobsContext();

  useEffect(() => {
    const count = filteredJobs.length;
    document.title = `${count} ${count === 1 ? "vaga" : "vagas"} | OpenBoard`;
  }, [filteredJobs.length]);

  const jobLabel = `${filteredJobs.length} ${filteredJobs.length === 1 ? "vaga" : "vagas"} filtradas`;
  const counterLabel = loading ? "Carregando..." : jobLabel;

  return (
    <JobsProvider>
      <section aria-labelledby="jobs-title" className="w-full py-4 sm:py-8">
        <JobsHeader
          counterLabel={counterLabel}
          showClearFilters={!error && hasActiveFilters}
          onClearFilters={clearFilters}
        />
        <JobsContent />
      </section>
    </JobsProvider>
  );
};
