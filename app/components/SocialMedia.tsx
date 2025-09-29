"use server";

import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

const SocialMedia = () => {
  return (
    <div className="absolute flex gap-7.5 items-center bottom-0 right-22.5">
      <span className="text-header-6">Find Me On</span>
      <div className="group bg-PrLavender/10 hover:bg-PrLavender p-3.25 rounded-full">
        <FaInstagram className="size-6 text-PrLavender group-hover:text-white duration-300" />
      </div>
      <div className="group bg-PrLavender/10 hover:bg-PrLavender p-3.25 rounded-full">
        <FaLinkedin className="size-6 text-PrLavender group-hover:text-white duration-300" />
      </div>
    </div>
  );
};

export default SocialMedia;
