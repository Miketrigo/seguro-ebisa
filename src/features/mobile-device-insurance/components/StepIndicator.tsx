interface StepIndicatorProps {
  currentStep: number;
  totalSteps?: number;
}

const stepLabels = ["Cotización", "Resumen", "Confirmación"];

export function StepIndicator({ currentStep, totalSteps = 3 }: StepIndicatorProps) {
  const progress = Math.min(100, Math.max(0, (currentStep / totalSteps) * 100));

  return (
    <div className="space-y-3" aria-label={`Paso ${currentStep} de ${totalSteps}`}>
      <div className="h-1.5 overflow-hidden rounded-full bg-[#B3C5D8]">
        <div
          className="h-full rounded-full bg-[#003E7E] transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-between gap-3 text-xs text-[#5F6366]">
        <span className="font-semibold text-[#003E7E]">{stepLabels[currentStep - 1]}</span>
        <span>{currentStep} de {totalSteps}</span>
      </div>
    </div>
  );
}
