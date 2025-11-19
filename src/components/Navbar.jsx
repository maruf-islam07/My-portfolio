import React, { useState } from "react";
import logo from "../assets/logo.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("#home");

  const MenuItems = [
    { name: "Home", link: "" },
    { name: "About", link: "#about" },
    { name: "Services", link: "#services" },
    { name: "Project", link: "#portfolio" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <nav className="w-screen bg-[#0F0F0F]/60 backdrop-blur-md shadow-sm fixed top-0 left-0 z-50">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center h-16 md:h-20" >
        {/* logo section */}
        <div>
          <a href="" className="flex items-center">
            <img src={logo} alt="" className="w-12 md:w-16" />
            <span className="mt-4 -mx-2.5 text-[19px] md:text-[25px] font-semibold bg-gradient-to-r from-[#18ACB9] via-[#ec1ed1] to-pink-500 text-transparent bg-clip-text hover:opacity-85 duration-300">
              MARUF
            </span>
          </a>
        </div>
        {/* menu section */}
        <div className="hidden md:flex items-center gap-4 font-semibold text-lg ">
          {MenuItems.map((item, index) => (
            <a
              key={index}
              href={item.link}
              className={`px-3 py-1.5  transition duration-300
                hover:text-pink-500 
               ${
                 active === item.name
                   ? "bg-gray-300 text-gray-800 rounded-md "
                   : "text-gray-300 "
               }`}
              onClick={() => setActive(item.name)}
            >
              {item.name}
            </a>
          ))}
        </div>
        {/* button section */}
        <button className="hidden md:block px-8 py-2 rounded-xl bg-gradient-to-r from-[#8038b3] to-[#cf25b3] transition duration-300 hover:opacity-85">
          <a href="">
            <span className=" text-amber-50 text-sm font-semibold">
              {" "}
              Hire Me{" "}
            </span>
          </a>
        </button>

        {/* mobile menu section */}

        <button className="md:hidden px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
          <svg
            className="h-9 w-8 text-gray-200"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
