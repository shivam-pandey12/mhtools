"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

export function TrackedButtonLink({
  href,
  eventName,
  eventParams,
  children,
  variant = "outline",
  size = "default",
  className,
  ariaLabel
}: {
  href: string;
  eventName: AnalyticsEventName;
  eventParams?: Record<string, string | number | boolean>;
  children: ReactNode;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  ariaLabel?: string;
}) {
  const handleClick = () => trackEvent(eventName, eventParams);
  const isPlainAnchor = href.startsWith("mailto:") || href.startsWith("http");

  return (
    <Button asChild variant={variant} size={size} className={className}>
      {isPlainAnchor ? (
        <a href={href} onClick={handleClick} aria-label={ariaLabel}>
          {children}
        </a>
      ) : (
        <Link href={href} onClick={handleClick} aria-label={ariaLabel}>
          {children}
        </Link>
      )}
    </Button>
  );
}
