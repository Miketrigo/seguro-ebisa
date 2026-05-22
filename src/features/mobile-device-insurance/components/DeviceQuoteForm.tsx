import { type FormEvent, useMemo, useState } from "react";
import {
  DeviceIdentityFields,
  type DeviceIdentityFieldErrors,
} from "./DeviceIdentityFields";
import { deviceRangeOptions } from "../data/insurancePlans";
import type { DeviceRange, InsuranceQuote, MobileOperator } from "../types";
import { calculateCoverageAmount, calculatePremium, formatBolivianos } from "../utils/calculatePremium";
import { validateImei } from "../utils/validateImei";
import { validatePurchaseDate } from "../utils/validatePurchaseDate";

interface DeviceQuoteFormProps {
  initialQuote?: InsuranceQuote | null;
  onSubmit: (quote: InsuranceQuote) => void;
}

type FormErrors = Partial<Record<"brand" | "model" | "value", string>> & DeviceIdentityFieldErrors;

export function DeviceQuoteForm({ initialQuote, onSubmit }: DeviceQuoteFormProps) {
  const [brand, setBrand] = useState(initialQuote?.brand ?? "");
  const [model, setModel] = useState(initialQuote?.model ?? "");
  const [value, setValue] = useState(initialQuote?.value ? String(initialQuote.value) : "");
  const [range, setRange] = useState<DeviceRange>(initialQuote?.range ?? "media");
  const [imei, setImei] = useState(initialQuote?.imei ?? "");
  const [invoiceNumber, setInvoiceNumber] = useState(initialQuote?.invoiceNumber ?? "");
  const [purchaseDate, setPurchaseDate] = useState(initialQuote?.purchaseDate ?? "");
  const [mobileOperator, setMobileOperator] = useState<MobileOperator | "">(
    initialQuote?.mobileOperator ?? "",
  );
  const [customMobileOperator, setCustomMobileOperator] = useState(
    initialQuote?.customMobileOperator ?? "",
  );
  const [ownershipDeclarationAccepted, setOwnershipDeclarationAccepted] = useState(
    initialQuote?.ownershipDeclarationAccepted ?? false,
  );
  const [errors, setErrors] = useState<FormErrors>({});

  const numericValue = Number(value);
  const premium = useMemo(() => calculatePremium(numericValue), [numericValue]);
  const coverageAmount = useMemo(() => calculateCoverageAmount(numericValue), [numericValue]);

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};

    if (!brand.trim()) {
      nextErrors.brand = "Ingresa la marca del dispositivo.";
    }

    if (!model.trim()) {
      nextErrors.model = "Ingresa el modelo del dispositivo.";
    }

    if (!value.trim() || Number.isNaN(numericValue) || numericValue <= 0) {
      nextErrors.value = "Ingresa un valor válido en bolivianos.";
    }

    if (!imei.trim()) {
      nextErrors.imei = "Ingresa el IMEI de tu dispositivo.";
    } else if (!validateImei(imei)) {
      nextErrors.imei = "El IMEI debe tener solo números y entre 14 y 16 dígitos.";
    }

    if (!validatePurchaseDate(purchaseDate)) {
      nextErrors.purchaseDate = "La fecha de compra no puede ser futura.";
    }

    if (!mobileOperator) {
      nextErrors.mobileOperator = "Selecciona tu operador telefónico.";
    }

    if (mobileOperator === "otro" && !customMobileOperator.trim()) {
      nextErrors.customMobileOperator = "Ingresa el nombre del operador.";
    }

    if (!ownershipDeclarationAccepted) {
      nextErrors.ownershipDeclarationAccepted =
        "Debes confirmar que el dispositivo puede asegurarse a tu nombre.";
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (!mobileOperator) {
      return;
    }

    onSubmit({
      brand: brand.trim(),
      model: model.trim(),
      value: numericValue,
      range,
      imei: imei.trim(),
      invoiceNumber: invoiceNumber.trim(),
      purchaseDate: purchaseDate.trim(),
      mobileOperator,
      customMobileOperator: mobileOperator === "otro" ? customMobileOperator.trim() : "",
      ownershipDeclarationAccepted,
      premium,
      coverageAmount,
      createdAt: new Date().toISOString(),
    });
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      <section className="rounded-2xl border border-[#D8DCE9] bg-white p-4 shadow-sm">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#1F2933]" htmlFor="device-brand">
              Marca del dispositivo
            </label>
            <input
              className="mt-2 w-full rounded-xl border border-[#B3C5D8] bg-white px-3 py-3 text-base text-[#1F2933] outline-none transition focus:border-[#0070E0] focus:ring-4 focus:ring-[#0070E0]/15"
              id="device-brand"
              name="device-brand"
              placeholder="Ej. Samsung, Apple, Xiaomi"
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
              aria-invalid={Boolean(errors.brand)}
              aria-describedby={errors.brand ? "device-brand-error" : undefined}
            />
            {errors.brand ? (
              <p className="mt-2 text-sm text-[#A24B00]" id="device-brand-error">
                {errors.brand}
              </p>
            ) : null}
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1F2933]" htmlFor="device-model">
              Modelo
            </label>
            <input
              className="mt-2 w-full rounded-xl border border-[#B3C5D8] bg-white px-3 py-3 text-base text-[#1F2933] outline-none transition focus:border-[#0070E0] focus:ring-4 focus:ring-[#0070E0]/15"
              id="device-model"
              name="device-model"
              placeholder="Ej. iPhone 14, Redmi Note 13"
              value={model}
              onChange={(event) => setModel(event.target.value)}
              aria-invalid={Boolean(errors.model)}
              aria-describedby={errors.model ? "device-model-error" : undefined}
            />
            {errors.model ? (
              <p className="mt-2 text-sm text-[#A24B00]" id="device-model-error">
                {errors.model}
              </p>
            ) : null}
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1F2933]" htmlFor="device-value">
              Valor aproximado del equipo en Bs
            </label>
            <input
              className="mt-2 w-full rounded-xl border border-[#B3C5D8] bg-white px-3 py-3 text-base text-[#1F2933] outline-none transition focus:border-[#0070E0] focus:ring-4 focus:ring-[#0070E0]/15"
              id="device-value"
              inputMode="decimal"
              min="1"
              name="device-value"
              placeholder="Ej. 3500"
              type="number"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              aria-invalid={Boolean(errors.value)}
              aria-describedby={errors.value ? "device-value-error" : undefined}
            />
            {errors.value ? (
              <p className="mt-2 text-sm text-[#A24B00]" id="device-value-error">
                {errors.value}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#D8DCE9] bg-white p-4 shadow-sm">
        <fieldset>
          <legend className="text-sm font-semibold text-[#1F2933]">Gama del equipo</legend>
          <div className="mt-3 grid gap-2">
            {deviceRangeOptions.map((option) => {
              const isSelected = range === option.value;

              return (
                <button
                  className={[
                    "rounded-xl border p-3 text-left transition",
                    isSelected
                      ? "border-[#003E7E] bg-[#EAF4FF] shadow-[inset_0_0_0_1px_#003E7E]"
                      : "border-[#D8DCE9] bg-white hover:border-[#0070E0]",
                  ].join(" ")}
                  key={option.value}
                  type="button"
                  onClick={() => setRange(option.value)}
                  aria-pressed={isSelected}
                >
                  <span className="block text-sm font-bold text-[#1F2933]">{option.label}</span>
                  <span className="mt-1 block text-xs leading-5 text-[#5F6366]">
                    {option.description}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </section>

      <DeviceIdentityFields
        imei={imei}
        invoiceNumber={invoiceNumber}
        purchaseDate={purchaseDate}
        mobileOperator={mobileOperator}
        customMobileOperator={customMobileOperator}
        ownershipDeclarationAccepted={ownershipDeclarationAccepted}
        errors={errors}
        onImeiChange={setImei}
        onInvoiceNumberChange={setInvoiceNumber}
        onPurchaseDateChange={setPurchaseDate}
        onMobileOperatorChange={(nextOperator) => {
          setMobileOperator(nextOperator);

          if (nextOperator !== "otro") {
            setCustomMobileOperator("");
          }
        }}
        onCustomMobileOperatorChange={setCustomMobileOperator}
        onOwnershipDeclarationChange={setOwnershipDeclarationAccepted}
      />

      <section className="rounded-2xl border border-[#D8DCE9] bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-[#5F6366]">Prima mensual estimada</p>
            <p className="mt-1 text-2xl font-bold text-[#003E7E]">{formatBolivianos(premium)}</p>
          </div>

          <div className="text-right">
            <p className="text-xs text-[#5F6366]">Cobertura hasta</p>
            <p className="mt-1 text-sm font-bold text-[#1F2933]">
              {formatBolivianos(coverageAmount)}
            </p>
          </div>
        </div>
      </section>

      <button
        className="w-full rounded-xl bg-[#003E7E] px-4 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#00366F] focus:outline-none focus:ring-4 focus:ring-[#0070E0]/25 disabled:cursor-not-allowed disabled:bg-[#B3C5D8]"
        type="submit"
      >
        Ver resumen del seguro
      </button>
    </form>
  );
}
