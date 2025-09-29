import Button from "./Button";

const Navbar = () => {
  const hoverLinks = "hover:text-PrLavender duration-300";

  return (
    <nav className="py-10 px-22.5 bg-SrBlack flex justify-between items-center">
      <p className="text-header-5">
        <span className="text-PrLavender">Lewi</span>Creative
      </p>

      <div>
        <ul className="flex items-center text-header-6 gap-10">
          <li className={`${hoverLinks}`}>Home</li>
          <li className={`${hoverLinks}`}>About</li>
          <li className={`${hoverLinks}`}>Project</li>
          <li className={`${hoverLinks}`}>Blog</li>
          <Button className="border-2 border-white hover:border-PrLavender hover:text-PrLavender p-3.5">
            Contact Me
          </Button>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
