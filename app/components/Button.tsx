import { Children, type ReactNode } from "react";
import cn from "~/utils/twMerge";

type ButtonsProps = {
  children: ReactNode;
  className?: string;
};

export default function Button({ children, className }: ButtonsProps) {
  return (
    <button className={cn("rounded-md duration-300", className)}>
      {Children.map(children, (child) => child)}
    </button>
  );
}
