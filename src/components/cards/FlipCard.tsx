// components/cards/FlipCard.tsx
import { memo, useCallback, useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

export type FlipCardProps = {
  front: React.ReactNode;
  back: React.ReactNode;
  isFlipped?: boolean; // controlled (optional)
  defaultFlipped?: boolean; // for future uncontrolled use
  onFlip?: (next: boolean) => void;
  className?: string;
  "aria-label"?: string;
};

const base3D: React.CSSProperties = {
  transformStyle: "preserve-3d",
  perspective: 1000,
};

const faceBase: React.CSSProperties = {
  backfaceVisibility: "hidden",
  WebkitBackfaceVisibility: "hidden",
};

export const FlipCard = memo(function FlipCard({
  front,
  back,
  isFlipped = false,
  onFlip,
  className,
  "aria-label": ariaLabel,
}: FlipCardProps) {
  const id = useId();
  const prefersReducedMotion = useReducedMotion();

  const handleToggle = useCallback(() => {
    onFlip?.(!isFlipped);
  }, [isFlipped, onFlip]);

  const handleKey = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onFlip?.(!isFlipped);
      }
    },
    [isFlipped, onFlip]
  );

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={ariaLabel ?? "Learning card"}
      aria-describedby={`${id}-hint`}
      onClick={handleToggle}
      onKeyDown={handleKey}
      className={[
        "relative w-full max-w-xl mx-auto cursor-pointer select-none outline-none",
        "rounded-xl shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500",
        className ?? "",
      ].join(" ")}
      style={base3D}
      animate={{ rotateY: isFlipped ? 180 : 0 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 } // accessibility: respect reduced motion
          : { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
      }
    >
      {/* Front */}
      <div
        style={{
          ...faceBase,
          transform: "rotateY(0deg)",
        }}
        className="absolute inset-0 bg-white rounded-xl p-6"
      >
        {front}
      </div>

      {/* Back */}
      <div
        style={{
          ...faceBase,
          transform: "rotateY(180deg)",
        }}
        className="absolute inset-0 bg-white rounded-xl p-6"
      >
        {back}
      </div>

      {/* Offscreen hint for screen readers */}
      <p id={`${id}-hint`} className="sr-only">
        Press Enter or Space to flip the card.
      </p>
    </motion.div>
  );
});
