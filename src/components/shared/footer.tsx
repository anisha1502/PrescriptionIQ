import { Shield, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50/50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Shield className="h-4 w-4 text-brand-500" />
            <span className="font-medium">Medical Disclaimer</span>
          </div>
          <p className="max-w-2xl text-xs leading-relaxed text-gray-400">
            PrescriptionIQ is an AI-powered informational tool and is <strong>not a substitute
            for professional medical advice, diagnosis, or treatment</strong>. Always seek the
            advice of your physician, pharmacist, or other qualified health provider with any
            questions you may have regarding medications or medical conditions. Never disregard
            professional medical advice or delay seeking it because of information provided by
            this application. In case of emergency, call 911 or your local emergency number.
          </p>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <span>Built with</span>
            <Heart className="h-3 w-3 text-red-400 fill-red-400" />
            <span>for medication safety</span>
            <span className="mx-2">·</span>
            <span>&copy; {new Date().getFullYear()} PrescriptionIQ</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
