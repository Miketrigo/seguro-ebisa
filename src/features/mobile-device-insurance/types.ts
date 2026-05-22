export type DeviceRange = "baja" | "media" | "alta";

export type MobileOperator = "entel" | "tigo" | "viva" | "otro";

export type FlowStep = "quote" | "summary" | "confirmation";

export interface QuoteInput {
  brand: string;
  model: string;
  value: number;
  range: DeviceRange;
  imei: string;
  invoiceNumber: string;
  purchaseDate: string;
  mobileOperator: MobileOperator;
  customMobileOperator: string;
  ownershipDeclarationAccepted: boolean;
}

export interface InsuranceQuote extends QuoteInput {
  premium: number;
  coverageAmount: number;
  createdAt: string;
}

export interface DeviceRangeOption {
  value: DeviceRange;
  label: string;
  description: string;
}

export type CoverageTone = "included" | "excluded";

export interface CoverageItemData {
  title: string;
  description: string;
  tone?: CoverageTone;
}

export interface MobileDeviceInsuranceFlowProps {
  onFinish?: (quote: InsuranceQuote) => void;
  onViewPolicies?: (quote: InsuranceQuote) => void;
  className?: string;
}
