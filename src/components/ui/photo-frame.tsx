import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PhotoFrameProps = {
  children: ReactNode;
  /** Classes for the print: aspect ratio or height. */
  className?: string;
  /**
   * Side the mat shows on: a sand card offset behind the print, low and to
   * one side, as if the photograph had been laid on it. Pick the side that
   * faces into the page so it is never cut by the screen edge. `none` leaves
   * the print alone on the page.
   */
  mat?: "start" | "end" | "none";
  /**
   * Entrance for photographs in the first screen: the paper fades in and the
   * image unveils inside it. The unveil clips only the image layer, so the
   * print's shadow is never clipped with it.
   */
  reveal?: boolean;
};

/**
 * A photograph set on the page as a physical print rather than a pasted
 * rectangle: a thin paper margin with a hairline edge, a warm layered contact
 * shadow (`photo-print` in globals.css), and on the image itself a faint edge,
 * light falloff and film grain (`photo-surface`). Corners stay square.
 */
export function PhotoFrame({
  children,
  className,
  mat = "none",
  reveal = false,
}: PhotoFrameProps) {
  return (
    <div className="relative isolate">
      {mat !== "none" && (
        <span
          aria-hidden="true"
          className={cn(
            "photo-mat absolute inset-0 -z-10 translate-y-(--mat-offset)",
            mat === "start" ? "-translate-x-(--mat-offset)" : "translate-x-(--mat-offset)",
            reveal && "animate-fade-in [animation-delay:700ms]",
          )}
        />
      )}
      <div className={cn("photo-print relative", reveal && "animate-fade-in", className)}>
        <div
          className={cn(
            "photo-surface grain absolute inset-0 overflow-hidden bg-linen",
            reveal && "animate-reveal [animation-delay:200ms]",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
