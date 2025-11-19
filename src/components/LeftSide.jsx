import React from "react";
import HeroImg from "../assets/hero-image.png";


function LeftSide() {
  return (
    <div className="order-1 lg:order-2 mr-0 lg:mr-10 " >
      <div className="relative md:text-left flex justify-center items-center ">
        <div className="h-[300px] w-[250px] sm:h-[470px] sm:w-[380px] bg-gradient-to-r from-[#8038b3] via-[#b33c95]  to-[#a5397a] border border-[#401f57]/20 rounded-3xl transform rotate-6"></div>

        <img
          src={HeroImg}
          alt=""
          className="h-[300px] w-[250px] sm:w-[380px] sm:h-[468px]  bg-transparent absolute top-0 border-2 border-pink-700 hover:transform hover:rotate-6 rounded-3xl object-cover transition-transform duration-500 ease-in-out opacity-85 z-50"
        />
        <div className="w-70 h-70 rounded-full absolute top-60 -left-12 border border-[#9e2ff2] opacity-30 "></div>
        
          
       
      </div>
    </div>
  );
}

export default LeftSide;
