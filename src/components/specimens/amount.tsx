import { Fragment } from "react";

/* Rupees for a column of amounts, with Indian digit grouping. The digits are
   tabular, so they line up; the commas are not, because the font's tabular
   comma is as wide as a digit ("14 , 820"). */
export function Amount({ value }: { value: number }) {
  return (
    <span className="whitespace-nowrap tabular-nums">
      ₹
      {value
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
