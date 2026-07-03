"use client";

import * as React from "react";

/**
 * Animates a number from 0 (or previous value) up to `target` over `duration` ms,
 * using an ease-out curve. Used for the instrument-style prediction readout.
 */
export function useCountUp(target: number, duration = 1200, active = true) {
  const [value, setValue] = React.useState(0);
  const frame = React.useRef<number>();

  React.useEffect(() => {
    if (!active) {
      setValue(0);
      return;
    }

    const start = performance.now();
    const from = 0;

    function tick(now: number) {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setValue(from + (target - from) * eased);
      if (t < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    }

    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, duration, active]);

  return value;
}
