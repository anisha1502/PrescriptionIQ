import { Shield } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export function Logo({ size = "md", showText = true }: LogoProps) {
  const iconSizes = { sm: "h-6 w-6", md: "h-8 w-8", lg: "h-10 w-10" };
  const textSizes = { sm: "text-lg", md: "text-xl", lg: "text-2xl" };

  return (
    <div className="flex items-center gap-2.5">
      <div className="relative">
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-brand-400 to-medical-teal blur-sm opacity-40" />
        <div className="relative flex items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-medical-teal p-1.5">
          <Shield className={`${iconSizes[size]} text-white`} strokeWidth={2.5} />
        </div>
      </div>
      {showText && (
        <div className="flex flex-col">
          <span className={`${textSizes[size]} font-bold tracking-tight text-gray-900`}>
            Prescription<span className="text-brand-600">IQ</span>
          </span>
          {size !== "sm" && (
            <span className="text-[10px] font-medium uppercase tracking-widest text-gray-400">
              AI Medication Safety
            </span>
          )}
        </div>
      )}
    </div>
  );
}
