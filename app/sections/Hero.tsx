import Button from "../components/Button";
import SocialMedia from "../components/SocialMedia";
import { FaRegFileAlt } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="flex relative p-22.5">
      <div className="flex flex-col gap-2.5">
        <h2 className="text-header-2">Hello Buds</h2>
        <h1 className="text-header-1">
          I am <span className="text-PrLavender">Dimas Ardiansyah</span>
        </h1>
        <span className="text-header-6 text-SrGrey">
          UI / UX Design Enthusiast
        </span>

        <div className="py-10 desc relative">
          <span className="text-header-6 text-SrGrey pt-5">
            I'm a person who has a keen interest in the design layout. I think
            presenting an attractive design is a matter of concern in developing
            a branding of products. To creates a good design, I focus on proper
            composition and visual decoration details in order to make it more
            professional. For the time being, I'm developing the skill for
            acquiring the UI/UX design for dynamic application and web
            development.
          </span>
        </div>
        <div className="flex flex-wrap gap-7.5">
          <Button className="text-white text-header-6 flex items-center justify-center hover:bg-white hover:text-PrLavender bg-PrLavender w-full py-3.5 gap-2.5 max-w-50">
            <FaRegFileAlt />
            <span>Download CV</span>
          </Button>
          <Button className="text-white text-header-6 border-1 border-white hover:border-PrLavender hover:text-PrLavender w-full py-3.5 text-center max-w-50">
            <span>More</span>
          </Button>
        </div>
      </div>
      <div></div>
      <SocialMedia />
    </section>
  );
};

export default Hero;
