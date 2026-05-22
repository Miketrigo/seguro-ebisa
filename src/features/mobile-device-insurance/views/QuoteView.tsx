import { DeviceQuoteForm } from "../components/DeviceQuoteForm";
import { StepIndicator } from "../components/StepIndicator";
import type { InsuranceQuote } from "../types";

interface QuoteViewProps {
  initialQuote?: InsuranceQuote | null;
  onSubmit: (quote: InsuranceQuote) => void;
}

export function QuoteView({ initialQuote, onSubmit }: QuoteViewProps) {
  return (
    <section className="min-h-screen bg-[#EEF3F8] text-[#1F2933]">
      <div className="mx-auto min-h-screen max-w-md bg-[#F7F9FC] sm:my-6 sm:min-h-0 sm:overflow-hidden sm:rounded-[24px] sm:shadow-xl">
        <header className="bg-[#003E7E] px-4 pb-7 pt-5 text-white">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-bold">eBisa +</span>
            <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-semibold">
              Banco BISA
            </span>
          </div>

          <p className="mt-8 text-sm font-semibold text-[#BFE0FF]">Seguro para celulares</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight">
            Protege tu celular en minutos desde eBisa +
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#D7E9FA]">
            Cotiza una microprima mensual y paga por débito automático desde tu cuenta Banco BISA.
          </p>
        </header>

        <main className="-mt-3 space-y-5 px-4 pb-8">
          <div className="rounded-2xl border border-[#D8DCE9] bg-white p-4 shadow-sm">
            <StepIndicator currentStep={1} />
          </div>

          <DeviceQuoteForm initialQuote={initialQuote} onSubmit={onSubmit} />
        </main>
      </div>
    </section>
  );
}
