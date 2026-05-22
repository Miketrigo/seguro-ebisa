import type { CoverageTone } from "../types";

interface CoverageItemProps {
  title: string;
  description: string;
  tone?: CoverageTone;
}

export function CoverageItem({ title, description, tone = "included" }: CoverageItemProps) {
  const isIncluded = tone === "included";

  return (
    <li className="flex gap-3 rounded-lg border border-[#D8DCE9] bg-white p-3">
      <span
        className={[
          "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
          isIncluded ? "bg-[#E6F4EA] text-[#147A3D]" : "bg-[#FFF3E8] text-[#A24B00]",
        ].join(" ")}
        aria-hidden="true"
      >
        {isIncluded ? (
          <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
            <path
              d="M3.25 8.2L6.5 11.45L12.75 4.95"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
            <path
              d="M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </span>

      <span className="min-w-0">
        <span className="block text-sm font-semibold text-[#1F2933]">{title}</span>
        <span className="mt-1 block text-xs leading-5 text-[#5F6366]">{description}</span>
      </span>
    </li>
  );
}
