import Navbar from "~/components/Navbar";
import Hero from "../sections/Hero";
import Footer from "~/sections/Footer";
import Offers from "~/sections/Offers";
import Projects from "~/sections/Projects";
import Highlight from "~/sections/Highlight";
import Reasoning from "~/sections/Reasoning";
import type { Offer } from "~/types/types";
import { useLoaderData } from "react-router";
import Skills from "~/sections/Skills";

const offers: Offer[] = [
  {
    img: "../../public/phone_image.svg",
    offer: "Mobile App Design",
  },
  {
    img: "../../public/phone_image.svg",
    offer: "Mobile App Design",
  },
  {
    img: "../../public/phone_image.svg",
    offer: "Mobile App Design",
  },
];

export async function loader() {
  return offers;
}

export default function Home() {
  const data = useLoaderData<typeof loader>();
  console.log(data);
  return (
    <div>
      <Navbar />
      <Hero />
      <Offers offers={data} />
      <Highlight />
      <Projects />
      <Reasoning />
      <Skills />
      <Footer />
    </div>
  );
}
