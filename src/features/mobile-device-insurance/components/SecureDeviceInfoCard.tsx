import type { InsuranceQuote, MobileOperator } from "../types";
import { formatBolivianos } from "../utils/calculatePremium";
import { maskImei } from "../utils/maskImei";

interface SecureDeviceInfoCardProps {
  quote: InsuranceQuote;
  title?: string;
  showTrustAlert?: boolean;
  showValidationReminder?: boolean;
}

const mobileOperatorLabels: Record<MobileOperator, string> = {
  entel: "Entel",
  tigo: "Tigo",
  viva: "Viva",
  otro: "Otro",
};

function formatDeviceRange(range: InsuranceQuote["range"]): string {
  return range.charAt(0).toUpperCase() + range.slice(1);
}

function formatMobileOperator(quote: InsuranceQuote): string {
  if (quote.mobileOperator === "otro") {
    return quote.customMobileOperator || mobileOperatorLabels.otro;
  }

  return mobileOperatorLabels[quote.mobileOperator];
}

function formatPurchaseDate(date: string): string {
  if (!date) {
    return "";
  }

  const [year, month, day] = date.split("-");

  return `${day}/${month}/${year}`;
}

export function SecureDeviceInfoCard({
  quote,
  title = "Datos del dispositivo asegurado",
  showTrustAlert = false,
  showValidationReminder = false,
}: SecureDeviceInfoCardProps) {
  const rows = [
    ["Marca", quote.brand],
    ["Modelo", quote.model],
    ["Gama", formatDeviceRange(quote.range)],
    ["Valor declarado", formatBolivianos(quote.value)],
    ["IMEI", maskImei(quote.imei)],
    ["Operador telefónico", formatMobileOperator(quote)],
    quote.invoiceNumber ? ["Factura o comprobante", quote.invoiceNumber] : null,
    quote.purchaseDate ? ["Fecha de compra", formatPurchaseDate(quote.purchaseDate)] : null,
  ].filter((row): row is [string, string] => Boolean(row));

  return (
    <section className="rounded-2xl border border-[#D8DCE9] bg-white p-4 text-left shadow-sm">
      <h2 className="text-base font-bold text-[#1F2933]">{title}</h2>

      {showTrustAlert ? (
        <div className="mt-3 rounded-xl bg-[#EAF4FF] p-3 text-sm leading-5 text-[#003E7E]">
          Estos datos nos ayudan a proteger tu equipo y agilizar la validación en caso de robo o
          daño.
        </div>
      ) : null}

      <dl className="mt-4 divide-y divide-[#E7EAF2]">
        {rows.map(([label, value]) => (
          <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-3 py-3" key={label}>
            <dt className="text-sm text-[#5F6366]">{label}</dt>
            <dd className="break-words text-right text-sm font-semibold text-[#1F2933]">{value}</dd>
          </div>
        ))}
      </dl>

      {showValidationReminder ? (
        <div className="mt-4 rounded-xl bg-[#FFF8E8] p-3 text-sm leading-5 text-[#745100]">
          Guarda estos datos. Serán utilizados para validar tu dispositivo en caso de siniestro.
        </div>
      ) : null}
    </section>
  );
}
