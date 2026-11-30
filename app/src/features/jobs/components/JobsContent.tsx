import { useEffect, type FC } from "react";
import { useJobsContext } from "../hooks/useJobsContext";
import { JobFiltersSidebar } from "./JobFiltersSidebar";
import { JobList } from "./JobList";
import { SearchBar } from "./SearchBar";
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
    <section aria-labelledby="jobs-title" className="w-full">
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
          <div className="py-3 sm:py-4">
            <SearchBar />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
            <JobFiltersSidebar />
            <div className="lg:col-span-3">
              <JobList />
            </div>
          </div>
        </>
      )}
    </section>
  );
};
