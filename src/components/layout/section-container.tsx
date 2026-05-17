import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionContainerProps = {
  children: ReactNode;
  className?: string;
  /** Wider cap for terminal / hero on 2xl+ */
  wide?: boolean;
};

export function SectionContainer({
  children,
  className,
  wide = false,
}: SectionContainerProps) {
  return (
    <div
      className={cn(
        "section-container mx-auto w-full",
        wide && "section-container--wide",
        className
      )}
    >
      {children}
    </div>
  );
}
