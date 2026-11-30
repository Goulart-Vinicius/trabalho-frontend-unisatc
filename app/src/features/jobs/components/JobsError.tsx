import type { FC } from "react";
import { Button } from "../../../shared/ui/Button";

interface IJobsErrorProps {
  error: string;
  onRetry: () => void;
}

export const JobsError: FC<IJobsErrorProps> = ({ error, onRetry }) => {
  return (
    <section aria-labelledby="jobs-error-title" className="w-full">
      <div className="bg-white border border-[#e2e5e9] rounded-lg p-6 sm:p-12 flex flex-col justify-center items-center text-center gap-4">
        <div
          aria-hidden="true"
          className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#f1f3f5] text-[#dc2626] flex items-center justify-center mx-auto text-2xl sm:text-3xl font-bold shrink-0"
        >
          !
        </div>

        <div className="flex flex-col justify-center items-center w-full max-w-md gap-5 sm:gap-6">
          <div className="flex flex-col gap-2 w-full">
            <h2
              id="jobs-error-title"
              className="text-lg sm:text-xl font-bold text-[#0e1013]"
            >
              Não foi possível carregar as vagas
            </h2>
            <p className="text-sm text-[#5f6774] wrap-break-word">{error}</p>
          </div>
          <Button
            onClick={onRetry}
            variant="secondary"
            size="md"
            className="w-full sm:w-auto"
          >
            Tentar novamente
          </Button>
        </div>
      </div>
    </section>
  );
};
