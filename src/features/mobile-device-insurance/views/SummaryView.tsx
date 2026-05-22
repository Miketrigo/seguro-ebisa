import { CoverageItem } from "../components/CoverageItem";
import { InsuranceCard } from "../components/InsuranceCard";
import { SecureDeviceInfoCard } from "../components/SecureDeviceInfoCard";
import { StepIndicator } from "../components/StepIndicator";
import { SummaryCard } from "../components/SummaryCard";
import { excludedCoverages, includedCoverages, productHighlights } from "../data/insurancePlans";
import type { InsuranceQuote } from "../types";

interface SummaryViewProps {
  quote: InsuranceQuote;
  termsAccepted: boolean;
  onTermsAcceptedChange: (accepted: boolean) => void;
  onBack: () => void;
  onSubmit: () => void;
}

export function SummaryView({
  quote,
  termsAccepted,
  onTermsAcceptedChange,
  onBack,
  onSubmit,
}: SummaryViewProps) {
  return (
    <section className="min-h-screen bg-[#EEF3F8] text-[#1F2933]">
      <div className="mx-auto min-h-screen max-w-md bg-[#F7F9FC] sm:my-6 sm:min-h-0 sm:overflow-hidden sm:rounded-[24px] sm:shadow-xl">
        <header className="bg-[#003E7E] px-4 pb-7 pt-5 text-white">
          <p className="text-sm font-semibold text-[#BFE0FF]">Resumen del seguro</p>
          <h1 className="mt-2 text-2xl font-bold leading-tight">Revisa tu cobertura antes de contratar</h1>
          <p className="mt-3 text-sm leading-6 text-[#D7E9FA]">
            Sin letras chicas: conoce qué cubre, qué no cubre y cómo se realizará el pago.
          </p>
        </header>

        <main className="-mt-3 space-y-5 px-4 pb-8">
          <div className="rounded-2xl border border-[#D8DCE9] bg-white p-4 shadow-sm">
            <StepIndicator currentStep={2} />
          </div>

          <InsuranceCard quote={quote} />
          <SummaryCard quote={quote} />
          <SecureDeviceInfoCard quote={quote} showTrustAlert />

          <section className="rounded-2xl border border-[#D8DCE9] bg-white p-4 shadow-sm">
            <h2 className="text-base font-bold text-[#1F2933]">Beneficios clave</h2>
            <ul className="mt-3 space-y-2">
              {productHighlights.map((highlight) => (
                <li className="flex gap-2 text-sm leading-5 text-[#5F6366]" key={highlight}>
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0070E0]" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="px-1 text-base font-bold text-[#1F2933]">Coberturas incluidas</h2>
            <ul className="mt-3 space-y-2">
              {includedCoverages.map((coverage) => (
                <CoverageItem
                  description={coverage.description}
                  key={coverage.title}
                  title={coverage.title}
                  tone={coverage.tone}
                />
              ))}
            </ul>
          </section>

          <section>
            <h2 className="px-1 text-base font-bold text-[#1F2933]">Exclusiones principales</h2>
            <ul className="mt-3 space-y-2">
              {excludedCoverages.map((coverage) => (
                <CoverageItem
                  description={coverage.description}
                  key={coverage.title}
                  title={coverage.title}
                  tone={coverage.tone}
                />
              ))}
            </ul>
          </section>

          <label className="flex gap-3 rounded-2xl border border-[#D8DCE9] bg-white p-4 shadow-sm">
            <input
              className="mt-1 h-5 w-5 rounded border-[#B3C5D8] text-[#003E7E] focus:ring-[#0070E0]"
              type="checkbox"
              checked={termsAccepted}
              onChange={(event) => onTermsAcceptedChange(event.target.checked)}
            />
            <span className="text-sm leading-6 text-[#1F2933]">
              Acepto los términos, exclusiones y el débito automático mensual desde mi cuenta Banco BISA.
            </span>
          </label>

          <div className="grid gap-3">
            <button
              className="w-full rounded-xl bg-[#003E7E] px-4 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#00366F] focus:outline-none focus:ring-4 focus:ring-[#0070E0]/25 disabled:cursor-not-allowed disabled:bg-[#B3C5D8]"
              type="button"
              onClick={onSubmit}
              disabled={!termsAccepted}
            >
              Contratar seguro
            </button>

            <button
              className="w-full rounded-xl border border-[#003E7E] bg-white px-4 py-3.5 text-base font-bold text-[#003E7E] transition hover:bg-[#EAF4FF] focus:outline-none focus:ring-4 focus:ring-[#0070E0]/20"
              type="button"
              onClick={onBack}
            >
              Volver a cotizar
            </button>
          </div>
        </main>
      </div>
    </section>
  );
}
