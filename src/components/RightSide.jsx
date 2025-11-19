import React from "react";
import { FaDownload, FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";



function RightSide() {
  return (
    <div className="order-2 w-1/2 lg:order-1 flex flex-col justify-center items-center lg:items-start mt-14 lg:mt-0 lg:mr-20 relative">
      <h1 className="text-2xl lg:text-start md:text-2xl font-bold text-gray-100 mb-6">
        Hi, I'm <span className="font-serif">Maruf</span>
      </h1>
      {/* positon  */}
      <h4 className=" text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
        MERN stack
        <br />
        <span className="text-gray-100 font-serif ">Developer.</span>
      </h4>

      {/* deskcription */}
      <p className="text-gray-400 mb-6 max-w-lg font-medium">
        I am a passionate MERN stack developer with expertise in building
        dynamic and responsive web applications. I love to create efficient and
        scalable solutions that provide excellent user experiences.
      </p>

      {/* button section */}
      <div className="flex items-center gap-4">
        <button className="flex gap-2 bg-gray-900 border border-[#cf25b3] px-3 py-2 rounded-2xl hover:bg-[#aa549c67] hover:scale-105 duration-300 items-center mx-0 sm:mx-3 ">
          <span className="hidden sm:block text-sm ">Download CV</span>
          <a href="">
            <FaDownload />
          </a>
        </button>

        {/* facebook link button */}
        <a 
        href=""
        className="bg-gradient-to-r bg-gray-700 px-2.5 py-2.5 rounded-full hover:from-blue-500 hover:to-purple-500 hover:scale-105 duration-300 transition-all transform"
        >
          <FaFacebookF />
        </a>

        {/* linkedin link button */}
        <a 
        href=""
        className="bg-gradient-to-r bg-gray-700 px-2.5 py-2.5 rounded-full hover:from-blue-500 hover:to-purple-500 hover:scale-105 duration-300 transition-all transform"
        >

          <FaLinkedinIn />
        </a>
        

        {/* github link button */}
        <a 
        href=""
        className="px-2.5 py-2.5 rounded-full bg-gradient-to-r from-gray-700 to-gray-900 hover:from-blue-500 hover:to-purple-500 duration-300 transition-all"
        >
          <FaGithub />
        </a>
      </div>
      
    </div>
  );
}

export default RightSide;
