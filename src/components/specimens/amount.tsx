import { Fragment } from "react";

/* A number for a column, with Indian digit grouping; rupees unless told not to. The digits are
   tabular, so they line up; the commas are not, because the font's tabular
   comma is as wide as a digit ("14 , 820"). */
export function Amount({
  value,
  currency = true,
}: {
  value: number;
  currency?: boolean;
}) {
  return (
    <span className="whitespace-nowrap tabular-nums">
      {value < 0 && "−"}
      {currency && "₹"}
      {Math.abs(value)
        .toLocaleString("en-IN")
        .split(",")
        .map((group, i) => (
          <Fragment key={i}>
            {i > 0 && <span className="proportional-nums">,</span>}
            {group}
          </Fragment>
        ))}
    </span>
  );
}
