import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import type { ClassValue } from "clsx";

// Merge Tailwind classes with clsx
const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export { cn };
