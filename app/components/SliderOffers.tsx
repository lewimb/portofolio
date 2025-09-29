import type { Offer, OffersProps } from "~/types/types";
import cn from "~/utils/twMerge";
import { useEffect, useState } from "react";

type Props = {
  offers: Offer[];
  active: number;
  setActive: Function;
};

export default function SliderOffers({ offers, active, setActive }: Props) {
  const [clear, setClear] = useState<number>(active);

  useEffect(() => {
    setClear(active);
  }, [active]);

  useEffect(() => {
    setActive(clear);
  }, [clear]);

  const clearStyling =
    "bg-PrLavender/30 p-12.5 border-2 border-PrLavender scale-110";
  const blurStyling = "bg-PrLavender/20 p-12.5 border-0  blur-[1px]";

  return (
    <div className="flex justify-between gap-12">
      {offers.map((item, idx) => (
        <div
          onClick={() => {
            setClear(idx);
          }}
          className={cn(
            "duration-500 rounded-lg",
            clear === idx ? clearStyling : blurStyling
          )}
          key={idx}
        >
          <img src={item.img} alt={item.offer} />
          <span className="text-header-4 text-PrLavender">{item.offer}</span>
        </div>
      ))}
    </div>
  );
}
