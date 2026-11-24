/* eslint-disable react-refresh/only-export-components -- Shared motion primitives intentionally pair hooks with components. */
import { animate, createScope, createTimeline, spring, stagger, utils, waapi } from "animejs";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type RefObject,
} from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const media = window.matchMedia(REDUCED_MOTION_QUERY);
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function useRouteMotion(
  root: RefObject<HTMLElement | null>,
  routeKey: string,
  reduced: boolean,
) {
  useEffect(() => {
    if (!root.current || reduced) return;

    const scope = createScope({ root: root.current }).add(() => {
      const timeline = createTimeline({ defaults: { ease: "out(3)" } });
      timeline
        .add(root.current!, { opacity: [0, 1], y: [6, 0], duration: 220 }, 0)
        .add('[data-motion="heading"]', { opacity: [0, 1], x: [-6, 0], duration: 220 }, 20)
        .add(
          '[data-motion="trace"]',
          { scaleX: [0, 1], duration: 220, transformOrigin: "left center" },
          40,
        )
        .add(
          '[data-motion="row"]',
          {
            opacity: [0, 1],
            y: [4, 0],
            duration: 180,
            delay: stagger([0, 196]),
          },
          60,
        );
    });

    return () => scope.revert();
  }, [root, routeKey, reduced]);
}

export function MotionReveal({
  children,
  motionKey,
  className,
  as: Component = "div",
}: {
  children: ReactNode;
  motionKey: string;
  className?: string;
  as?: ElementType;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!ref.current || reduced) return;
    const scope = createScope({ root: ref.current }).add(() => {
      waapi.animate(ref.current!, {
        opacity: [0, 1],
        translateY: [6, 0],
        duration: 280,
        ease: spring({ stiffness: 260, damping: 32 }),
      });
    });
    return () => scope.revert();
  }, [motionKey, reduced]);

  return (
    <Component ref={ref} className={className} data-motion="panel">
      {children}
    </Component>
  );
}

export function MotionMeter({
  value,
  className,
  delay = 0,
  style,
}: {
  value: number;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const renderedValue = useRef(0);
  const reduced = useReducedMotion();
  const safeValue = utils.clamp(value, 0, 1);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (reduced) {
      renderedValue.current = safeValue;
      element.style.transform = `scaleX(${safeValue})`;
      return;
    }

    const state = { value: renderedValue.current };
    let animation: ReturnType<typeof animate> | undefined;
    const scope = createScope({ root: element }).add(() => {
      animation = animate(state, {
        value: safeValue,
        duration: 520,
        delay,
        ease: "out(3)",
        onUpdate: () => {
          renderedValue.current = state.value;
          element.style.transform = `scaleX(${state.value})`;
        },
      });
    });
    return () => {
      animation?.cancel();
      scope.revert();
      element.style.transform = `scaleX(${renderedValue.current})`;
    };
  }, [delay, reduced, safeValue]);

  return (
    <div
      ref={ref}
      className={className}
      data-motion="meter"
      style={{ ...style, transformOrigin: "left center" }}
    />
  );
}

export function StatusTrace({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (reduced) {
      element.style.transform = "scaleX(.65)";
      return;
    }

    const scope = createScope({ root: element }).add(() => {
      createTimeline({ loop: true, defaults: { ease: "inOut(2)" } })
        .add(element, { scaleX: [0.15, 0.78], duration: 760 })
        .add(element, { scaleX: 0.32, duration: 620 });
    });
    return () => scope.revert();
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={className}
      data-motion="status"
      style={{ transformOrigin: "left center" }}
    />
  );
}
