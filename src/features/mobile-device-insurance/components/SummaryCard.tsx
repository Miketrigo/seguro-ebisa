import type { InsuranceQuote } from "../types";
import { formatBolivianos } from "../utils/calculatePremium";

interface SummaryCardProps {
  quote: InsuranceQuote;
}

export function SummaryCard({ quote }: SummaryCardProps) {
  const rows = [
    ["Prima mensual", `${formatBolivianos(quote.premium)} / mes`],
    ["Pago", "Débito automático mensual desde cuenta Banco BISA"],
  ];

  return (
    <section className="rounded-2xl border border-[#D8DCE9] bg-white p-4 shadow-sm">
      <h2 className="text-base font-bold text-[#1F2933]">Resumen de contratación</h2>
      <dl className="mt-4 divide-y divide-[#E7EAF2]">
        {rows.map(([label, value]) => (
          <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-3 py-3" key={label}>
            <dt className="text-sm text-[#5F6366]">{label}</dt>
            <dd className="text-right text-sm font-semibold text-[#1F2933]">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 rounded-xl bg-[#EAF4FF] p-3 text-sm leading-5 text-[#003E7E]">
        Cobertura aproximada de hasta 80% del valor declarado del dispositivo.
      </div>
    </section>
  );
}
