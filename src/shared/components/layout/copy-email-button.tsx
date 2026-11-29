'use client';

import { useEffect, useState } from 'react';
import { FaCheck, FaCopy } from 'react-icons/fa6';

type CopyEmailButtonProps = {
  email: string;
};

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.assign(`mailto:${email}`);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Email address copied to clipboard' : `Copy ${email}`}
      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-4 font-mono text-xs text-muted-foreground transition-[background-color,border-color,color,transform] duration-200 ease-out hover:border-foreground/30 hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-safe:active:scale-[0.98]"
    >
      {copied ? (
        <FaCheck aria-hidden="true" className="shrink-0" />
      ) : (
        <FaCopy aria-hidden="true" className="shrink-0" />
      )}
      <span aria-live="polite">{copied ? 'Copied' : email}</span>
    </button>
  );
}
