import type { InsuranceQuote } from "../types";
import { formatBolivianos } from "../utils/calculatePremium";
import { SecureDeviceInfoCard } from "./SecureDeviceInfoCard";

interface SuccessStateProps {
  quote: InsuranceQuote;
  onFinish: () => void;
  onViewPolicies: () => void;
}

export function SuccessState({ quote, onFinish, onViewPolicies }: SuccessStateProps) {
  return (
    <section className="rounded-2xl border border-[#D8DCE9] bg-white p-5 text-center shadow-sm">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E6F4EA] text-[#147A3D]">
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 12.4L9.2 16.6L19 6.8"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <p className="mt-5 text-sm font-semibold uppercase tracking-[0.08em] text-[#0070E0]">
        Solicitud enviada
      </p>
      <h1 className="mt-2 text-2xl font-bold text-[#1F2933]">
        Tu seguro fue solicitado con éxito
      </h1>
      <p className="mt-3 text-sm leading-6 text-[#5F6366]">
        Recibirás tu certificado digital en eBisa + y por correo.
      </p>

      <div className="mt-6 rounded-xl bg-[#F3F7FB] p-4 text-left">
        <dl className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <dt className="text-sm text-[#5F6366]">Equipo</dt>
            <dd className="text-right text-sm font-semibold text-[#1F2933]">
              {quote.brand} {quote.model}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-3">
            <dt className="text-sm text-[#5F6366]">Prima mensual</dt>
            <dd className="text-right text-sm font-semibold text-[#1F2933]">
              {formatBolivianos(quote.premium)} / mes
            </dd>
          </div>
          <div className="flex items-start justify-between gap-3">
            <dt className="text-sm text-[#5F6366]">Cobertura estimada</dt>
            <dd className="text-right text-sm font-semibold text-[#1F2933]">
              {formatBolivianos(quote.coverageAmount)}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-4">
        <SecureDeviceInfoCard
          quote={quote}
          title="Datos para validar tu dispositivo"
          showValidationReminder
        />
      </div>

      <div className="mt-6 grid gap-3">
        <button
          className="w-full rounded-xl bg-[#003E7E] px-4 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#00366F] focus:outline-none focus:ring-4 focus:ring-[#0070E0]/25"
          type="button"
          onClick={onFinish}
        >
          Finalizar
        </button>

        <button
          className="w-full rounded-xl border border-[#003E7E] bg-white px-4 py-3.5 text-base font-bold text-[#003E7E] transition hover:bg-[#EAF4FF] focus:outline-none focus:ring-4 focus:ring-[#0070E0]/20"
          type="button"
          onClick={onViewPolicies}
        >
          Ver mis seguros
        </button>
      </div>
    </section>
  );
}
