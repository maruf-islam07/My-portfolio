import React from "react";
import bg from "../assets/bg.png";
import { AiOutlineHtml5 } from "react-icons/ai";
import { FaCss3, FaJs, FaNodeJs, FaReact } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiExpress, SiMongodb } from "react-icons/si";

function Expriance() {
  const mySkills = [
    {
      icon: <AiOutlineHtml5 size={40} color="#E34F26" />,
      title: "HTML5",
      percentage: 90,
    },
    {
      icon: <FaCss3 size={40} color="#1572B6" />,
      title: "CSS3",
      percentage: 85,
    },
    {
      icon: <RiTailwindCssFill size={40} color="#563D7C" />,
      title: "Tailwind CSS",
      percentage: 80,
    },
    {
      icon: <FaJs size={40} color="#F7DF1E" />,
      title: "JavaScript",
      percentage: 80,
    },
    {
      icon: <FaReact size={40} color="#61DAFB" />,
      title: "React",
      percentage: 75,
    },
    {
      icon: <FaNodeJs size={40} color="#339933" />,
      title: "Node.js",
      percentage: 70,
    },
    {
      icon: <SiExpress size={40} color="#F05032" />,
      title: "Express.js",
      percentage: 80,
    },
    {
      icon: <SiMongodb size={40} color="#764ABC" />,
      title: "MongoDB",
      percentage: 65,
    },
  ];

  return (
    <div className="relative w-full" id="about">
      <img
        src={bg}
        alt=""
        className="absolute -top-95 right-4 w-full h-[900px] opacity-30"
      />
      {/* Expriance Section */}
      <div className="max-w-[1440px] mx-auto  z-1 grid grid-cols-2 md:grid-cols-3 items-center justify-between  py-20 px-10 gap-8">
        <div className="flex gap-4">
          <h2 className="text-4xl font-bold text-[#6a6cff]">1+</h2>
          <p className="text-sm text-gray-400">
            Years <br /> Of Experience
          </p>
        </div>
        <div className="flex gap-4">
          <h2 className="text-4xl font-bold text-[#6a6cff]">10+</h2>
          <p className="text-sm text-gray-400">
            Project
            <br /> Completed
          </p>
        </div>
        <div className="flex gap-4">
          <h2 className="text-4xl font-bold text-[#6a6cff]">10+</h2>
          <p className="text-sm text-gray-400">
            Happy
            <br /> Clinets
          </p>
        </div>
      </div>
      {/* my skills */}
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">
        <div className=" text-center py-10">
          <h2 className="text-5xl font-bold text-white mb-5 mt-20">
            My Best <span className="text-pink-500">Skills</span> & <span className="text-pink-500">Technologies</span>
          </h2>
          <p className="text-gray-400">
            We put your ideas and thus your wishes in the form of a unique web
            project that <br /> inspires you and your customers.
          </p>

          {/* technologies I have worked with:  */}
          {
            <div className="max-w-6xl h-[300px] mx-auto border-x flex items-center border-pink-500 px-4">
              <div className="overflow-hidden max-w-5xl mx-auto mt-8  ">
                <div className="flex  gap-8 animate-scroll">
                  {[...mySkills, ...mySkills].map((skill, index) => (
                    <div
                      key={index}
                      className="flex flex-col justify-between items-center 
                   bg-[#1e293b]/50 px-6 w-40 h-40 
                   py-4 rounded-xl shadow-lg"
                    >
                      <div className="text-4xl">{skill.icon}</div>

                      <h3 className="text-md font-semibold text-white text-center">
                        {skill.title}
                      </h3>

                      <div className="text-white text-sm font-medium">
                        {skill.percentage}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  );
}

export default Expriance;
