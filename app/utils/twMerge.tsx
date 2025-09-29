import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// can accept strings, arrays, objects, conditionals etc.
export default function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
