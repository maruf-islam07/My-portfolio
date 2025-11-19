import React from 'react'
import { FaFacebook, FaGithub, FaLinkedin } from 'react-icons/fa'

function Footer() {
  return (
    <div>
      <footer className="w-screen bg-[#0F0F0F]/60 backdrop-blur-md shadow-sm mt-20">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Maruf Islam. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a href="https://www.facebook.com/OrdinaryMaruf07" className="text-gray-400 hover:text-blue-800 transition duration-300">
              <FaFacebook size={20}/>
            </a>
            <a href="https://www.linkedin.com/in/maruf-islam07/" className="text-gray-400 hover:text-blue-600 transition duration-300">
              <FaLinkedin size={20}/>
            </a>
            <a href="https://github.com/maruf-islam07" className="text-gray-400 hover:text-pink-500 transition duration-300">
              <FaGithub size={20} />
            </a>
            
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer