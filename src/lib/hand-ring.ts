/* A hand-drawn ring, like a marker circling something: a smooth, slightly
   tilted oval drawn clockwise from the upper left, carried on past its start
   so the last stretch runs alongside the first as a tail */
export function handRing(cx: number, cy: number, rx: number, ry: number) {
  const tilt = (-4 * Math.PI) / 180;
  const start = -2.5;
  const sweep = Math.PI * 2 * 1.1;
  const steps = 140;
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const u = i / steps;
    const angle = start + u * sweep;
    /* Starts just inside the line; the overshoot runs just outside it */
    const tail = Math.max(0, (u - 0.8) / 0.2);
    const r = 0.96 + 0.02 * u + 0.05 * tail;
    const x = rx * r * Math.cos(angle);
    const y = ry * r * Math.sin(angle);
    return `${(cx + x * Math.cos(tilt) - y * Math.sin(tilt)).toFixed(1)} ${(
      cy +
      x * Math.sin(tilt) +
      y * Math.cos(tilt)
    ).toFixed(1)}`;
  });
  return `M${points.join("L")}`;
}
