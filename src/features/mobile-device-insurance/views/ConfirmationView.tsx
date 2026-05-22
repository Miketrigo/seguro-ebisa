import { StepIndicator } from "../components/StepIndicator";
import { SuccessState } from "../components/SuccessState";
import type { InsuranceQuote } from "../types";

interface ConfirmationViewProps {
  quote: InsuranceQuote;
  onFinish: () => void;
  onViewPolicies: () => void;
}

export function ConfirmationView({ quote, onFinish, onViewPolicies }: ConfirmationViewProps) {
  return (
    <section className="min-h-screen bg-[#EEF3F8] text-[#1F2933]">
      <div className="mx-auto min-h-screen max-w-md bg-[#F7F9FC] sm:my-6 sm:min-h-0 sm:overflow-hidden sm:rounded-[24px] sm:shadow-xl">
        <header className="bg-[#003E7E] px-4 pb-7 pt-5 text-white">
          <p className="text-sm font-semibold text-[#BFE0FF]">Confirmación</p>
          <h1 className="mt-2 text-2xl font-bold leading-tight">Solicitud registrada</h1>
          <p className="mt-3 text-sm leading-6 text-[#D7E9FA]">
            Tu protección queda en proceso de emisión digital.
          </p>
        </header>

        <main className="-mt-3 space-y-5 px-4 pb-8">
          <div className="rounded-2xl border border-[#D8DCE9] bg-white p-4 shadow-sm">
            <StepIndicator currentStep={3} />
          </div>

          <SuccessState quote={quote} onFinish={onFinish} onViewPolicies={onViewPolicies} />
        </main>
      </div>
    </section>
  );
}
