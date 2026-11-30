import { useEffect, type FC } from "react";
import { useJobsContext } from "../hooks/useJobsContext";
import { JobFiltersSidebar } from "./JobFiltersSidebar";
import { JobList } from "./JobList";
import { JobsError } from "./JobsError";
import { JobsHeader } from "./JobsHeader";
import { JobsSkeleton } from "./JobsSkeleton";

export const JobsContent: FC = () => {
  const { filteredJobs, loading, error, hasActiveFilters, clearFilters } =
    useJobsContext();

  useEffect(() => {
    const count = filteredJobs.length;
    document.title = `${count} ${count === 1 ? "vaga" : "vagas"} | OpenBoard`;
  }, [filteredJobs.length]);

  const counterLabel = loading
    ? "Carregando..."
    : `${filteredJobs.length} ${filteredJobs.length === 1 ? "vaga" : "vagas"} filtradas`;

  return (
    <section aria-labelledby="jobs-title" className="w-full py-4 sm:py-8">
      <JobsHeader
        counterLabel={counterLabel}
        showClearFilters={!error && hasActiveFilters}
        onClearFilters={clearFilters}
      />

      {error ? (
        <JobsError error={error} onRetry={() => window.location.reload()} />
      ) : loading ? (
        <JobsSkeleton />
      ) : (
        <>
          <JobFiltersSidebar />
          <JobList />
        </>
      )}
    </section>
  );
};
