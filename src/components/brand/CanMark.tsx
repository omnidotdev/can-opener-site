import cn from "@/lib/utils";

import type { ComponentProps } from "react";

interface Props extends ComponentProps<"svg"> {
  /** Simplified geometry that holds at small sizes. Defaults to the full detail */
  small?: boolean;
}

// Constructed geometry from the brand kit (`path-full.txt` and `path-small.txt`)
// The can is circles and arcs and the handles are tapered bars with round ends
// Both share the 512 unit viewBox and shift up 13 units to sit centered
const FULL =
  "M 256 46 A 104 104 0 0 0 152 150 A 104 104 0 0 0 256 254 A 104 104 0 0 0 360 150 A 104 104 0 0 0 256 46 z M 256 61 C 314.29427 61.002089 357.05382 116.73199 341.96289 173.03906 A 9 9 0 0 1 330.93945 179.40234 A 9 9 0 0 1 324.57617 168.38086 C 336.7204 123.06848 302.91155 79.0017 256 79 A 9 9 0 0 1 247 70 A 9 9 0 0 1 256 61 z M 256 104 A 46 46 0 0 1 302 150 A 46 46 0 0 1 256 196 A 46 46 0 0 1 210 150 A 46 46 0 0 1 256 104 z M 256 128 A 22 22 0 0 0 234 150 A 22 22 0 0 0 256 172 A 22 22 0 0 0 278 150 A 22 22 0 0 0 256 128 z M 168.62109 232.25 A 34.000615 34.000615 0 0 0 159.59961 250.93945 L 131.49023 450.9707 A 34 34 0 0 0 198.82031 460.43945 L 226.12109 266.2207 A 120 120 0 0 1 168.62109 232.25 z M 343.37891 232.25 A 120 120 0 0 1 285.87891 266.2207 L 313.17969 460.43945 A 34 34 0 0 0 380.50977 450.9707 L 352.40039 250.93945 A 34.000615 34.000615 0 0 0 343.37891 232.25 z";

const SMALL =
  "M 256 46 A 104 104 0 0 0 152 150 A 104 104 0 0 0 256 254 A 104 104 0 0 0 360 150 A 104 104 0 0 0 256 46 z M 256 98 A 52 52 0 0 1 308 150 A 52 52 0 0 1 256 202 A 52 52 0 0 1 204 150 A 52 52 0 0 1 256 98 z M 256 124 A 26 26 0 0 0 230 150 A 26 26 0 0 0 256 176 A 26 26 0 0 0 282 150 A 26 26 0 0 0 256 124 z M 164.7207 233.92773 A 38.000013 38.000013 0 0 0 155.08008 254.33984 L 128.08008 446.44922 A 38.000013 38.000013 0 1 0 203.33984 457.0293 L 229.4668 271.12891 A 124 124 0 0 1 164.7207 233.92773 z M 347.2793 233.92773 A 124 124 0 0 1 282.5332 271.12891 L 308.66016 457.0293 A 38.000013 38.000013 0 0 0 383.91992 446.44922 L 356.91992 254.33984 A 38.000013 38.000013 0 0 0 347.2793 233.92773 z";

/**
 * Can Opener mark: a handheld can opener. Filled with the current text color, so
 * set it with a text utility such as `text-primary`
 */
const CanMark = ({ small = false, className, ...rest }: Props) => (
  <svg
    viewBox="0 0 512 512"
    aria-hidden="true"
    className={cn("can-mark", className)}
    {...rest}
  >
    <path
      d={small ? SMALL : FULL}
      transform="translate(0 -13)"
      fill="currentColor"
    />
  </svg>
);

export default CanMark;
