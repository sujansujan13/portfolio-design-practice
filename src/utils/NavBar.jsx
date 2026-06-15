import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div
      className={`w-full sticky top-0 z-50 transition-all duration-300 py-5
        ${scrolled ? "backdrop-blur-3xl  shadow-md" : "bg-page-background"}`}
    >
      <nav className="container  mx-auto   flex flex-row items-center justify-center gap-x-70 font-display ">
        <div>
          <h1 className="text-5xl font-bold">
            S<span className="text-amber-500">a</span>m
          </h1>
        </div>
        <div className="text-white">
          <ul className="flex gap-10 items-center text-lg ">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/services">Services</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/skills">Skills</Link>
            </li>
            <li>
              <Link to="/portfolio">Portfolio</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default NavBar;
