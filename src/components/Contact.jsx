import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";

function Contact() {
  return (
    <div
      id="contact"
      className="w-screen max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col lg:flex-row gap-12"
    >
      {/* get in touch card */}
      <div className="border border-pink-400 px-10 py-20 rounded-xl flex flex-col gap-6 lg:w-1/3">
        <h2 className="text-4xl font-bold text-gray-200 mb-4">Get in Touch</h2>
        <p className="text-gray-400 mb-8">
          Feel free to reach out via the form or directly through my contact details.
        </p>
        <p className="flex items-center gap-3">
          <IoMdMail />
          <span>mdmarufislam711846@gmail.com</span>
        </p>
        <p className="flex items-center gap-3">
          <FaPhoneAlt />
          <span>+880 1318909174</span>
        </p>
      </div>
      {/* contact form */}
      <form className="max-w-5xl mx-auto flex flex-col gap-6 border border-pink-400 px-10 py-20 rounded-xl lg:w-2/3">
        <h2 className="text-5xl text-center font-bold text-white mb-5 mt-20">
         Message <span className="text-pink-500 ">ME</span>
          <div className="h-1 w-50 bg-pink-500 mx-auto mt-5"></div>
        </h2>
        <input
          type="text"
          placeholder="Your Name"
          className="w-full px-28 py-2 rounded-md bg-gray-800 text-gray-200 border border-gray-600 focus:outline-none focus:border-pink-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full px-4 py-2 rounded-md bg-gray-800 text-gray-200 border border-gray-600 focus:outline-none focus:border-pink-500"
        />
        <textarea
          placeholder="Your Message"
          rows="5"
          className="w-full px-4 py-2 rounded-md bg-gray-800 text-gray-200 border border-gray-600 focus:outline-none focus:border-pink-500"
        ></textarea>
        <button
          type="submit"
          className="px-6 py-2 rounded-xl bg-gradient-to-r from-[#8038b3] to-[#cf25b3] text-amber-50 font-semibold hover:opacity-85 transition duration-300"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;
