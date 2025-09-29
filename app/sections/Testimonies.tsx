import TestimoniesCarousel from "~/components/TestimoniesCarousel";

export default function Testimonies() {
  return (
    <div className="text-center">
      <div className="px-22.5 py-22.5">
        <h6 className="text-header-6 text-SrGrey">Testimonials</h6>
        <h2 className="text-header-2 text-white">What Do They Say About Me</h2>
      </div>
      <TestimoniesCarousel />
    </div>
  );
}
