import type { InsuranceQuote } from "../types";
import { formatBolivianos } from "../utils/calculatePremium";

interface InsuranceCardProps {
  quote: InsuranceQuote;
}

export function InsuranceCard({ quote }: InsuranceCardProps) {
  return (
    <section className="rounded-2xl border border-[#D8DCE9] bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0070E0]">
            Banco BISA
          </p>
          <h2 className="mt-1 text-lg font-bold text-[#1F2933]">
            Seguro para dispositivos móviles
          </h2>
          <p className="mt-2 text-sm leading-5 text-[#5F6366]">
            Protección mensual para tu celular, solicitada desde eBisa +.
          </p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#003E7E] text-white">
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M8.25 3.75H15.75C16.5784 3.75 17.25 4.42157 17.25 5.25V18.75C17.25 19.5784 16.5784 20.25 15.75 20.25H8.25C7.42157 20.25 6.75 19.5784 6.75 18.75V5.25C6.75 4.42157 7.42157 3.75 8.25 3.75Z"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path d="M10.5 17.25H13.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#F3F7FB] p-3">
          <p className="text-xs text-[#5F6366]">Prima mensual</p>
          <p className="mt-1 text-xl font-bold text-[#003E7E]">
            {formatBolivianos(quote.premium)}
          </p>
        </div>

        <div className="rounded-xl bg-[#F3F7FB] p-3">
          <p className="text-xs text-[#5F6366]">Cobertura estimada</p>
          <p className="mt-1 text-xl font-bold text-[#003E7E]">
            {formatBolivianos(quote.coverageAmount)}
          </p>
        </div>
      </div>
    </section>
  );
}
