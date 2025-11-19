import Contact from "./Contact";
import Education from "./Education";
import Expriance from "./Expriance";
import Footer from "./Footer";
import LeftSide from "./LeftSide";
import RightSide from "./RightSide";
import Services from "./Services";

function Hero() {
  return (
    <div className="w-screen  mt-28 lg:mt-28 relative" >
      
      <div className="w-screen max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col lg:flex-row items-center lg:justify-between ">
        <LeftSide />
        <RightSide />
      </div>
      <Expriance />
      <Education />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}

export default Hero;
