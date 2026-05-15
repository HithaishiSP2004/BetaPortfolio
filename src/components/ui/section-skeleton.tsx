/** Lightweight placeholder while below-the-fold sections lazy-load. */
export function SectionSkeleton() {
  return (
    <div
      className="min-h-[28vh] w-full animate-pulse border-t border-border-subtle/40 bg-bg-raised/15"
      role="status"
      aria-live="polite"
      aria-label="Loading section"
    />
  );
}
