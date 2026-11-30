import { type FC } from "react";
import { useJobsContext } from "../hooks/useJobsContext";
import { JobList } from "./JobList";
import { JobsError } from "./JobsError";
import { JobsSkeleton } from "./JobsSkeleton";
import { SearchBar } from "./SearchBar";
import { JobFiltersMobile } from "./JobFiltersMobile";
import { JobFiltersSidebar } from "./JobFiltersSidebar";

export const JobsContent: FC = () => {
  const { loading, error } = useJobsContext();
  if (error) {
    return <JobsError error={error} onRetry={() => window.location.reload()} />;
  }
  if (loading) {
    return <JobsSkeleton />;
  }

  return (
    <div>
      <div className="py-3 sm:py-4 hidden sm:block">
        <SearchBar />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
        <div className="hidden sm:block">
          <JobFiltersSidebar />
        </div>
        <div className="block sm:hidden">
          <JobFiltersMobile />
        </div>
        <div className="lg:col-span-3">
          <JobList />
        </div>
      </div>
    </div>
  );
};
