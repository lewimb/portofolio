import type { Project } from "~/types/types";
import ProjectsList from "../components/ProjectsList";
import { MdOutlineEmail } from "react-icons/md";
import Button from "../components/Button";

export default function Projects() {
  const dummyProjects: Project[] = [
    {
      imgWeb:
        "https://i.pinimg.com/736x/87/2a/53/872a53adae6d5eb103b228e2c7f590b3.jpg",
      webTitle: "Personal Portfolio",
      webUrl: "https://myportfolio.dev",
    },
    {
      imgWeb:
        "https://i.pinimg.com/736x/87/2a/53/872a53adae6d5eb103b228e2c7f590b3.jpg",
      webTitle: "E-Commerce Store",
      webUrl: "https://shopdemo.com",
    },
    {
      imgWeb:
        "https://i.pinimg.com/736x/87/2a/53/872a53adae6d5eb103b228e2c7f590b3.jpg",
      webTitle: "SaaS Dashboard",
      webUrl: "https://saasapp.io",
    },
    {
      imgWeb:
        "https://i.pinimg.com/736x/87/2a/53/872a53adae6d5eb103b228e2c7f590b3.jpg",
      webTitle: "Tech Blog",
      webUrl: "https://techblog.dev",
    },
  ];

  return (
    <div className="text-center relative px-22.5 py-45">
      <p className="absolute text-[200px] font-semibold top-10 text-transparent -left-36 text-stroke -z-10">
        MY PROJECT
      </p>
      <h2 className="text-header-2 pb-22.5">Latest Projects</h2>
      <div className="flex flex-col gap-12.5 max-h-[800px] overflow-scroll">
        {dummyProjects.map((project, idx) => (
          <ProjectsList
            key={idx}
            webTitle={project.webTitle}
            webUrl={project.webUrl}
            imgWeb={project.imgWeb}
          />
        ))}
      </div>

      <div className="flex p-12.5 mt-22.5 bg-TrBlack rounded-lg justify-between items-center">
        <div className="flex flex-col text-start gap-2.5">
          <h3 className="text-header-3">Have any project in mind?</h3>
          <span className="text-SrGrey text-body-6">
            i'm available for freelancing
          </span>
        </div>
        
        <div className="flex space-x-7.5">
          <Button className="border-2 border-white hover:border-PrLavender text-header-6 hover:text-PrLavender p-3.5">
            More Projects
          </Button>
          <Button className="text-header-6 gap-1.25 flex items-center bg-PrLavender hover:bg-white  hover:text-PrLavender p-3.5">
            <MdOutlineEmail />
            Email Me
          </Button>
        </div>
      </div>
    </div>
  );
}
