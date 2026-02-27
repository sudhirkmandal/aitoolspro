import { useEffect, useState } from 'react';

/**
 * Animated number counter.
 * @param {number} target   - final value
 * @param {number} duration - animation duration ms
 * @param {boolean} start   - begin counting when true
 */
export default function useCounter(target, duration = 1600, start = false) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let t0 = null;

    const step = (ts) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / duration, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setValue(Math.floor(e * target));
      if (p < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [target, duration, start]);

  return value;
}
