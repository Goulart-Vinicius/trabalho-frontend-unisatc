import type { FC } from "react";
import { JobsProvider } from "../context/JobsProvider";
import { JobsContent } from "./JobsContent";

export const Jobs: FC = () => {
  return (
    <JobsProvider>
      <JobsContent />
    </JobsProvider>
  );
};
