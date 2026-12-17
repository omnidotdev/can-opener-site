import cn from "@/lib/utils";

import type { ReactNode } from "react";

interface Props {
  title: ReactNode;
  children?: ReactNode;
  align?: "center" | "left";
  className?: string;
}

/**
 * Section heading: a title and a short plain lede, no kicker above it.
 */
const SectionHeading = ({
  title,
  children,
  align = "center",
  className,
}: Props) => (
  <div
    className={cn(
      "flex flex-col gap-4",
      align === "center" && "mx-auto max-w-2xl items-center text-center",
      className,
    )}
  >
    <h2 className="font-bold text-3xl tracking-tight md:text-4xl">{title}</h2>
    {children && (
      <p className="text-lg text-muted-foreground leading-relaxed">
        {children}
      </p>
    )}
  </div>
);

export default SectionHeading;
