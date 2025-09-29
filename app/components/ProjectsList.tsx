import type { Project } from "~/types/types";
import Button from "./Button";

export default function ProjectsList({ imgWeb, webTitle, webUrl }: Project) {
  return (
    <div className="p-12.5 bg-TrBlack flex items-center justify-between rounded-lg">
      <div className="flex space-x-22.5 items-center">
        <img
          className="w-80 h-47.5 object-cover rounded-lg"
          src={imgWeb}
          alt={webTitle}
        />
        <h3 className="text-header-3">{webTitle}</h3>
      </div>
      <Button className="bg-PrLavender px-5 py-3.75 hover:bg-white hover:text-PrLavender text-header-6">
        View Details
      </Button>
    </div>
  );
}
