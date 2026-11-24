import { animate, createScope, utils } from "animejs";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/animations/motion";

/** Counts from 0 to a fraction and renders it as a percentage. */
export function Counter({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const safeValue = utils.clamp(value, 0, 1);
    if (reduce) {
      el.textContent = `${Math.round(safeValue * 100)}%`;
      return;
    }
    const progress = { value: 0 };
    const scope = createScope({ root: el }).add(() => {
      animate(progress, {
        value: safeValue,
        duration: 520,
        ease: "out(3)",
        onUpdate: () => {
          el.textContent = `${Math.round(progress.value * 100)}%`;
        },
      });
    });
    return () => scope.revert();
  }, [value, reduce]);
  return (
    <span ref={ref} className={className} data-motion="counter">
      0%
    </span>
  );
}
