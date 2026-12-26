"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

type CopyEmailButtonProps = {
  email: string;
};

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!copied && !failed) return;
    const timer = window.setTimeout(() => {
      setCopied(false);
      setFailed(false);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [copied, failed]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setFailed(false);
      setCopied(true);
    } catch {
      try {
        const input = document.createElement("textarea");
        input.value = email;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(input);
        setCopied(ok);
        setFailed(!ok);
      } catch {
        setCopied(false);
        setFailed(true);
      }
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/60 hover:text-accent"
    >
      {copied ? (
        <>
          <CheckIcon className="h-4 w-4 text-accent" />
          <span>Email copied</span>
        </>
      ) : failed ? (
        <span>Copy failed — select manually</span>
      ) : (
        <>
          <CopyIcon className="h-4 w-4" />
          <span>Copy email</span>
        </>
      )}
    </button>
  );
}
