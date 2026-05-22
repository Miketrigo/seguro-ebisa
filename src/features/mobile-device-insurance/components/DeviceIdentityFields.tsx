import type { MobileOperator } from "../types";

export type DeviceIdentityFieldErrors = Partial<
  Record<
    | "imei"
    | "invoiceNumber"
    | "purchaseDate"
    | "mobileOperator"
    | "customMobileOperator"
    | "ownershipDeclarationAccepted",
    string
  >
>;

interface DeviceIdentityFieldsProps {
  imei: string;
  invoiceNumber: string;
  purchaseDate: string;
  mobileOperator: MobileOperator | "";
  customMobileOperator: string;
  ownershipDeclarationAccepted: boolean;
  errors: DeviceIdentityFieldErrors;
  onImeiChange: (value: string) => void;
  onInvoiceNumberChange: (value: string) => void;
  onPurchaseDateChange: (value: string) => void;
  onMobileOperatorChange: (value: MobileOperator | "") => void;
  onCustomMobileOperatorChange: (value: string) => void;
  onOwnershipDeclarationChange: (accepted: boolean) => void;
}

const mobileOperatorOptions: Array<{ value: MobileOperator; label: string }> = [
  { value: "entel", label: "Entel" },
  { value: "tigo", label: "Tigo" },
  { value: "viva", label: "Viva" },
  { value: "otro", label: "Otro" },
];

function buildDescriptionIds(ids: Array<string | false | undefined>): string | undefined {
  const validIds = ids.filter(Boolean);

  return validIds.length > 0 ? validIds.join(" ") : undefined;
}

export function DeviceIdentityFields({
  imei,
  invoiceNumber,
  purchaseDate,
  mobileOperator,
  customMobileOperator,
  ownershipDeclarationAccepted,
  errors,
  onImeiChange,
  onInvoiceNumberChange,
  onPurchaseDateChange,
  onMobileOperatorChange,
  onCustomMobileOperatorChange,
  onOwnershipDeclarationChange,
}: DeviceIdentityFieldsProps) {
  const showCustomOperator = mobileOperator === "otro";

  return (
    <section className="rounded-2xl border border-[#D8DCE9] bg-white p-4 shadow-sm">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0070E0]">
          Validación del equipo
        </p>
        <h2 className="mt-1 text-base font-bold text-[#1F2933]">Datos de identificación</h2>
        <p className="mt-2 text-sm leading-5 text-[#5F6366]">
          Esta información ayuda a validar la afiliación y reducir errores al asegurar tu celular.
        </p>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <label className="block text-sm font-semibold text-[#1F2933]" htmlFor="device-imei">
            IMEI del dispositivo
          </label>
          <input
            autoComplete="off"
            className="mt-2 w-full rounded-xl border border-[#B3C5D8] bg-white px-3 py-3 text-base text-[#1F2933] outline-none transition focus:border-[#0070E0] focus:ring-4 focus:ring-[#0070E0]/15"
            id="device-imei"
            inputMode="numeric"
            maxLength={16}
            name="device-imei"
            placeholder="Ej. 356938035643809"
            type="text"
            value={imei}
            onChange={(event) => onImeiChange(event.target.value)}
            aria-invalid={Boolean(errors.imei)}
            aria-describedby={buildDescriptionIds([
              "device-imei-help",
              "device-imei-context",
              errors.imei && "device-imei-error",
            ])}
          />
          <p className="mt-2 text-xs leading-5 text-[#5F6366]" id="device-imei-help">
            Este código identifica de forma única tu celular.
          </p>
          <p className="mt-1 text-xs leading-5 text-[#5F6366]" id="device-imei-context">
            Puedes encontrarlo marcando *#06# en tu celular.
          </p>
          {errors.imei ? (
            <p className="mt-2 text-sm text-[#A24B00]" id="device-imei-error">
              {errors.imei}
            </p>
          ) : null}
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#1F2933]" htmlFor="device-invoice">
            Número de factura o comprobante
          </label>
          <input
            className="mt-2 w-full rounded-xl border border-[#B3C5D8] bg-white px-3 py-3 text-base text-[#1F2933] outline-none transition focus:border-[#0070E0] focus:ring-4 focus:ring-[#0070E0]/15"
            id="device-invoice"
            name="device-invoice"
            placeholder="Ej. 001-123456"
            type="text"
            value={invoiceNumber}
            onChange={(event) => onInvoiceNumberChange(event.target.value)}
            aria-describedby={buildDescriptionIds([
              "device-invoice-help",
              !invoiceNumber.trim() && "device-invoice-soft-warning",
            ])}
          />
          <p className="mt-2 text-xs leading-5 text-[#5F6366]" id="device-invoice-help">
            Nos ayuda a validar la propiedad y antigüedad del equipo. Recomendado para facilitar
            futuras validaciones.
          </p>
          {!invoiceNumber.trim() ? (
            <p
              className="mt-2 rounded-xl bg-[#FFF8E8] p-3 text-xs leading-5 text-[#745100]"
              id="device-invoice-soft-warning"
            >
              Podrás completar este dato más adelante si es requerido para validar un siniestro.
            </p>
          ) : null}
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#1F2933]" htmlFor="device-purchase-date">
            Fecha de compra
          </label>
          <input
            className="mt-2 w-full rounded-xl border border-[#B3C5D8] bg-white px-3 py-3 text-base text-[#1F2933] outline-none transition focus:border-[#0070E0] focus:ring-4 focus:ring-[#0070E0]/15"
            id="device-purchase-date"
            name="device-purchase-date"
            type="date"
            value={purchaseDate}
            onChange={(event) => onPurchaseDateChange(event.target.value)}
            aria-invalid={Boolean(errors.purchaseDate)}
            aria-describedby={buildDescriptionIds([
              "device-purchase-date-help",
              errors.purchaseDate && "device-purchase-date-error",
            ])}
          />
          <p className="mt-2 text-xs leading-5 text-[#5F6366]" id="device-purchase-date-help">
            Ayuda a estimar la antigüedad del dispositivo.
          </p>
          {errors.purchaseDate ? (
            <p className="mt-2 text-sm text-[#A24B00]" id="device-purchase-date-error">
              {errors.purchaseDate}
            </p>
          ) : null}
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#1F2933]" htmlFor="device-operator">
            Operador telefónico
          </label>
          <select
            className="mt-2 w-full rounded-xl border border-[#B3C5D8] bg-white px-3 py-3 text-base text-[#1F2933] outline-none transition focus:border-[#0070E0] focus:ring-4 focus:ring-[#0070E0]/15"
            id="device-operator"
            name="device-operator"
            value={mobileOperator}
            onChange={(event) => onMobileOperatorChange(event.target.value as MobileOperator | "")}
            aria-invalid={Boolean(errors.mobileOperator)}
            aria-describedby={buildDescriptionIds([
              "device-operator-help",
              "device-operator-context",
              errors.mobileOperator && "device-operator-error",
            ])}
          >
            <option value="">Selecciona un operador</option>
            {mobileOperatorOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs leading-5 text-[#5F6366]" id="device-operator-help">
            Este dato puede ayudar en procesos de bloqueo o validación del equipo.
          </p>
          <p className="mt-1 text-xs leading-5 text-[#5F6366]" id="device-operator-context">
            Puede ser útil en procesos de bloqueo o reporte.
          </p>
          {errors.mobileOperator ? (
            <p className="mt-2 text-sm text-[#A24B00]" id="device-operator-error">
              {errors.mobileOperator}
            </p>
          ) : null}
        </div>

        {showCustomOperator ? (
          <div>
            <label
              className="block text-sm font-semibold text-[#1F2933]"
              htmlFor="device-custom-operator"
            >
              Nombre del operador
            </label>
            <input
              className="mt-2 w-full rounded-xl border border-[#B3C5D8] bg-white px-3 py-3 text-base text-[#1F2933] outline-none transition focus:border-[#0070E0] focus:ring-4 focus:ring-[#0070E0]/15"
              id="device-custom-operator"
              name="device-custom-operator"
              placeholder="Ingresa el nombre del operador"
              type="text"
              value={customMobileOperator}
              onChange={(event) => onCustomMobileOperatorChange(event.target.value)}
              aria-invalid={Boolean(errors.customMobileOperator)}
              aria-describedby={errors.customMobileOperator ? "device-custom-operator-error" : undefined}
            />
            {errors.customMobileOperator ? (
              <p className="mt-2 text-sm text-[#A24B00]" id="device-custom-operator-error">
                {errors.customMobileOperator}
              </p>
            ) : null}
          </div>
        ) : null}

        <label className="flex gap-3 rounded-xl border border-[#D8DCE9] bg-[#F8FAFD] p-3">
          <input
            className="mt-1 h-5 w-5 rounded border-[#B3C5D8] text-[#003E7E] focus:ring-[#0070E0]"
            type="checkbox"
            checked={ownershipDeclarationAccepted}
            onChange={(event) => onOwnershipDeclarationChange(event.target.checked)}
            aria-invalid={Boolean(errors.ownershipDeclarationAccepted)}
            aria-describedby={buildDescriptionIds([
              "device-ownership-help",
              errors.ownershipDeclarationAccepted && "device-ownership-error",
            ])}
          />
          <span>
            <span className="block text-sm font-semibold leading-6 text-[#1F2933]">
              Declaro que el dispositivo registrado es de mi propiedad o cuento con autorización
              para asegurarlo.
            </span>
            <span className="mt-1 block text-xs leading-5 text-[#5F6366]" id="device-ownership-help">
              Confirmo que la información ingresada es correcta y que el dispositivo puede ser
              asegurado a mi nombre.
            </span>
            {errors.ownershipDeclarationAccepted ? (
              <span className="mt-2 block text-sm text-[#A24B00]" id="device-ownership-error">
                {errors.ownershipDeclarationAccepted}
              </span>
            ) : null}
          </span>
        </label>
      </div>
    </section>
  );
}
