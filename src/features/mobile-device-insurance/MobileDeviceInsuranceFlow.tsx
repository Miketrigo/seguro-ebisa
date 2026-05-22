import { useState } from "react";
import type { FlowStep, InsuranceQuote, MobileDeviceInsuranceFlowProps } from "./types";
import { ConfirmationView } from "./views/ConfirmationView";
import { QuoteView } from "./views/QuoteView";
import { SummaryView } from "./views/SummaryView";

export function MobileDeviceInsuranceFlow({
  onFinish,
  onViewPolicies,
  className,
}: MobileDeviceInsuranceFlowProps) {
  const [step, setStep] = useState<FlowStep>("quote");
  const [quote, setQuote] = useState<InsuranceQuote | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(false);

  function handleQuoteSubmit(nextQuote: InsuranceQuote) {
    setQuote(nextQuote);
    setTermsAccepted(false);
    setStep("summary");
  }

  function handleContractInsurance() {
    if (!quote || !termsAccepted) {
      return;
    }

    setStep("confirmation");
  }

  function handleBackToQuote() {
    setTermsAccepted(false);
    setStep("quote");
  }

  function handleFinish() {
    if (quote) {
      onFinish?.(quote);
    }

    setQuote(null);
    setTermsAccepted(false);
    setStep("quote");
  }

  function handleViewPolicies() {
    if (quote) {
      onViewPolicies?.(quote);
    }
  }

  return (
    <div className={className}>
      {step === "quote" ? (
        <QuoteView initialQuote={quote} onSubmit={handleQuoteSubmit} />
      ) : null}

      {step === "summary" && quote ? (
        <SummaryView
          quote={quote}
          termsAccepted={termsAccepted}
          onTermsAcceptedChange={setTermsAccepted}
          onBack={handleBackToQuote}
          onSubmit={handleContractInsurance}
        />
      ) : null}

      {step === "confirmation" && quote ? (
        <ConfirmationView quote={quote} onFinish={handleFinish} onViewPolicies={handleViewPolicies} />
      ) : null}
    </div>
  );
}
