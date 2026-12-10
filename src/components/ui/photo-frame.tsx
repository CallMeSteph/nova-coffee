import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PhotoFrameProps = {
  children: ReactNode;
  /**
   * Classes for the print itself: aspect ratio, height, entrance animation.
   * Add `max-lg:photo-flush` (or similar) where the print bleeds edge to edge.
   */
  className?: string;
  /**
   * Side the paper mat shows on: a sand block offset behind the print, like a
   * photograph laid on a sheet of card. Pick the side that faces the page,
   * never the edge the print bleeds off. `none` leaves the print alone.
   */
  mat?: "start" | "end" | "none";
  /** Classes for the mat, e.g. to show it only from a breakpoint up. */
  matClassName?: string;
};

/**
 * A photograph set on the page as a print rather than a pasted rectangle:
 * a hairline edge, a faint inner falloff and a soft, warm contact shadow
 * (`photo-print` in globals.css), film grain, and optionally a mat offset
 * behind it for depth. Corners stay square, in keeping with the grid.
 */
export function PhotoFrame({
  children,
  className,
  mat = "none",
  matClassName,
}: PhotoFrameProps) {
  return (
    <div className="relative isolate">
      {mat !== "none" && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 -z-10 translate-y-(--mat-offset) bg-sand/45",
            mat === "start" ? "-translate-x-(--mat-offset)" : "translate-x-(--mat-offset)",
            matClassName,
          )}
        />
      )}
      <div className={cn("photo-print grain relative overflow-hidden bg-linen", className)}>
        {children}
      </div>
    </div>
  );
}
