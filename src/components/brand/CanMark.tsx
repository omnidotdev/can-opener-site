import cn from "@/lib/utils";

import type { ComponentProps } from "react";

/**
 * Can-Opener mark: a can seen from above. The rim is a ring, the lid is lifted
 * toward its hinge at the top right, and the crescent between them is the light
 * falling in. Built from exact circles so it holds at 16px
 */
const CanMark = ({ className, ...rest }: ComponentProps<"svg">) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    className={cn("can-mark", className)}
    {...rest}
  >
    <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="3" />
    <circle cx="16" cy="16" r="8.5" className="fill-primary" />
    <circle
      cx="18.5"
      cy="13.5"
      r="8.5"
      fill="currentColor"
      className="can-lid"
    />
  </svg>
);

export default CanMark;
