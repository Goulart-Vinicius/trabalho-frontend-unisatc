import { useEffect, type FC } from "react";
import { useJobsContext } from "../hooks/useJobsContext";
import { JobFiltersSidebar } from "./JobFilterSidebar";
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
    : `${filteredJobs.length} ${
        filteredJobs.length === 1 ? "vaga" : "vagas"
      } filtradas`;

  let content;
  if (error) {
    content = <JobsError error={error} onRetry={() => window.location.reload()} />;
  } else if (loading) {
    content = <JobsSkeleton />;
  } else {
    content = (
      <>
        <JobFiltersSidebar />
        <JobList />
      </>
    );
  }

  return (
    <section aria-labelledby="jobs-title" className="w-full py-4 sm:py-8">
      <JobsHeader
        counterLabel={counterLabel}
        showClearFilters={!error && hasActiveFilters}
        onClearFilters={clearFilters}
      />
      {content}
    </section>
  );
};
