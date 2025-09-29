import type { OffersProps } from "~/types/types";
import SliderOffers from "./SliderOffers";
import { useState } from "react";
import cn from "~/utils/twMerge";

export default function OffersWrapper({ offers }: OffersProps) {
  const [active, setActive] = useState<number>(0);

  const arr = new Array(3).fill(null).map((_, i) => ({
    id: i + 1,
  }));

  const handlePagination = (curr: number) => {
    if (curr >= 0) {
      if (active === 2) {
        setActive(0);
        return;
      }
      setActive(active + 1);
    } else {
      if (active === 0) {
        setActive(2);
        return;
      }
      setActive(active - 1);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="w-full bg-white/2 border border-white/5  p-15 rounded-lg blur-[1px]">
        <SliderOffers offers={offers} active={active} setActive={setActive} />
      </div>

      <div className="flex items-center gap-6">
        <img
          onClick={() => handlePagination(-1)}
          src="/left_arrow.svg"
          alt="/left_arrow.svg"
          className="cursor-pointer"
        />
        <div className="flex gap-3.25">
          {arr.map((_, idx) => (
            <div
              key={idx}
              className={cn(
                "w-15 duration-300 bg-SrGrey h-2.5 rounded-full",
                idx === active && "bg-PrLavender"
              )}
            />
          ))}
        </div>
        <img
          onClick={() => handlePagination(1)}
          src="/right_arrow.svg"
          alt="/left_arrow.svg"
          className="cursor-pointer"
        />
      </div>
    </div>
  );
}
