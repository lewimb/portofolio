import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-SrBlack flex justify-between p-22.5">
      <div className="flex flex-col gap-7.5">
        <h2 className="text-header-2">Get in Touch</h2>
        <span className="text-header-6 text-SrGrey font-normal">
          For business and partnership inquiry please contact me below!
        </span>

        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-5">
            <FaPhoneAlt className="border border-white rounded-full size-7 p-1.25" />
            <div className="text-body-6">
              <p className="text-SrGrey">Phone</p>
              <p>08128457003</p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <MdOutlineMail className="border border-white rounded-full size-7 p-1.25" />
            <div className="text-body-6">
              <p className="text-SrGrey">Email</p>
              <p>borosilewi@gmail.com</p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <FaLocationDot className="border border-white rounded-full size-7 p-1.25" />
            <div className="text-body-6">
              <p className="text-SrGrey">Address</p>
              <p>Griya Japan Raya Tahap 4 B2/01, Sooko, Mojokerto</p>
            </div>
          </div>
        </div>
      </div>
      <div>
        <img src="../../public/footer_image.svg" alt="footer image" />
      </div>
    </footer>
  );
};

export default Footer;
