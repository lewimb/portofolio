import type { OffersProps } from "~/types/types";
import OffersWrapper from "~/components/OffersWrapper";

const Offers = ({ offers }: OffersProps) => {
  return (
    <section className="flex flex-col justify-center items-center px-22.5 py-44">
      <div className="flex flex-col justify-center items-center text-center gap-7.5 ">
        <h6 className="text-header-6 text-PrGrey">What Do I Offer</h6>
        <h2 className="text-header-2 lg:max-w-3/5">
          Creates Professional Design That's Oriented Towards Client Needs
        </h2>

        <OffersWrapper offers={offers} />
      </div>
    </section>
  );
};

export default Offers;
