import React from "react";
import { FaCode, FaMobile } from "react-icons/fa";
import { FcEditImage } from "react-icons/fc";
import { MdOutlineLaptopChromebook } from "react-icons/md";

function Services() {

   const myService =[
    {id:1,
        icon:<MdOutlineLaptopChromebook size={40} />,
        title:"Web Development",
        description:"I build responsive and dynamic websites using modern technologies like React, Node.js, and Tailwind CSS.",
    list :["Custom Web Apps","Progressive Web Apps","Single Page Applications"]
    },
    {id:2, 
        icon:<FaMobile size={40} />,
        title:"Responsive Design",
        description:"Crafting mobile-first, adaptive layouts that work flawlessly on all devices and screen sizes.",
    list :["Mobile Optimization","Cross-Browser Compatibility","Touch-Friendly Interfaces"]
    },
    {id:3, 
        icon:<FaCode size={40}/>,
        title:"Frontend Development", 
        description:"Developing interactive and high-performance UIs using modern frontend frameworks.",
    list :["React.js & Next.js","Tailwind CSS & TypeScript","API Integration"]
    },
    {
        id:4,
        icon:<FcEditImage size={40} />,
        title:"user Interface (UI) Design",
        description:"Translating modern Figma designs into pixel-perfect, responsive React components.",
        list :["Figma to React","Component Libraries","Animations & Transitions"]
    }
   ]
    
  return (
    <div className="w-full max-w-[1440px] mx-auto px-8 py-20" id="services">
      {/* service title */}
      <h2 className="text-5xl text-center font-bold text-white mb-5 mt-20">
        My <span className="text-pink-500 ">Services</span>
        <div className="h-1 w-40 bg-pink-500 mx-auto mt-5"></div>
      </h2>
      {/* service decription */}
        <p className="text-center text-gray-400 max-w-3xl mx-auto mt-4">
           provide a wide range of services to turn your ideas into reality. Here's how I can help you succeed.provide a wide range of services to turn your ideas into reality. Here's how I can help you succeed.
        </p>
        {/* service card */}
        {
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {myService.map(({id,icon, title, description, list})=>(
                <div key={id} className="bg-[#1e293b]/40 p-6 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300">
                     <p>{icon}</p>
                    <h3 className="text-2xl font-semibold text-white mb-4">{title}</h3>
                    <p className="text-gray-400 mb-4">{description}</p>
                    <ul className="list-disc list-inside text-gray-400">
                        {list.map((item, index)=>(
                            <li key={index} className="mb-2">{item}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
        }
    </div>
  );
}

export default Services;
