import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  /** Show mono glyph prefix (N≡xt·In) */
  showGlyph?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizeClass = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg sm:text-xl",
};

export function NextinBrand({ className, showGlyph = false, size = "md" }: Props) {
  return (
    <span
      className={cn(
        "inline-flex flex-wrap items-baseline gap-x-1.5 font-semibold tracking-tight",
        sizeClass[size],
        className
      )}
    >
      {showGlyph ? (
        <span className="font-mono text-[0.85em] font-normal uppercase tracking-widest text-text-muted">
          N≡xt·
        </span>
      ) : null}
      <span>
        <span className="text-text-primary">Next</span>
        <span className="text-accent">In</span>
        <span className="text-text-muted"> Studios</span>
      </span>
    </span>
  );
}
