"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { CONTACT_CONFIG } from "@/data/contact";

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = CONTACT_CONFIG.email;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0E0E11] border border-white/15 hover:border-white/35 active:scale-[0.98] text-[#FFFFFF] font-semibold text-xs sm:text-sm tracking-wide uppercase px-6 py-4 rounded-lg transition-all cursor-pointer sm:min-w-[152px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {copied ? (
        <>
          <span>COPIED</span>
          <Check className="w-4 h-4" aria-hidden="true" />
        </>
      ) : (
        <span>COPY EMAIL</span>
      )}
    </button>
  );
}
