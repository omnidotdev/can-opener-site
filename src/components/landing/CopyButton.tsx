import { Check, Copy } from "lucide-react";
import { useState } from "react";

import cn from "@/lib/utils";

interface Props {
  value: string;
  label?: string;
  className?: string;
}

/**
 * Copy a value to the clipboard, confirming with a check for a moment.
 */
const CopyButton = ({ value, label = "Copy command", className }: Props) => {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard
      ?.writeText(value)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      })
      .catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : label}
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-md text-tin-400 transition-colors hover:bg-tin-800 hover:text-tin-100",
        className,
      )}
    >
      {copied ? (
        <Check className="size-4 text-lid-400" />
      ) : (
        <Copy className="size-4" />
      )}
    </button>
  );
};

export default CopyButton;
