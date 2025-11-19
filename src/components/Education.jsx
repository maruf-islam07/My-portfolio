import React from "react";
import { PiStudent } from "react-icons/pi";

function Education() {
  return (
    <div className="px-4 py-20">
      <h2 className="text-5xl text-center font-bold text-white mb-5 mt-20">
        Educational <span className="text-pink-500 ">Journey</span>
        <div className="h-1 w-50 bg-pink-500 mx-auto mt-5"></div>
      </h2>
      {/* Educational card  */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto px-5 lg:px-0">
        {/* Card 1 */}
        <div className="bg-[#1e293b]/40 p-6 rounded-xl shadow-lg">

          <button className="py-1.5 px-3 bg-[#28214F] rounded-2xl mb-2 flex items-center gap-2">
            <PiStudent size={40} />
            <span className="mt-2">2023 - present</span>
          </button>
          <h3 className="text-2xl font-semibold text-white mb-1">
            Diploma in Engineering - <br /> Computer Science and Technology
          </h3>
          <h4 className="mb-4 text-gray-300 font-semibold">Kurigram Polytechnic Institute, Kurigram</h4>
          <p className="text-gray-400">
            Deep diving into core concepts of computer science including DSA,
            OOP, and full-stack web development with a focus on building
            scalable applications.
          </p>
        </div>
        {/* Card 2 */}
        <div className="bg-[#1e293b]/40 p-6 rounded-xl shadow-lg ">
          <button className="py-1.5 px-3 bg-[#28214F] rounded-2xl mb-2 flex items-center gap-2">
            <PiStudent size={40} />
            <span>passing Year : 2022</span>
          </button>
          <h3 className="text-2xl font-semibold text-white mb-2">
            Secondary School Certificate (SSC)
          </h3>
          <h4 className="mb-3 text-gray-300 font-semibold">Shibdeb Char High School, Rangpur</h4>
          <p className=" text-gray-400">
            Completed secondary education with a focus on science subjects,
            laying a strong foundation for future studies in technology and
            engineering.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Education;
