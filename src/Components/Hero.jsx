import React from "react";

const Hero = () => {
  return (
    <div className="flex justify-center items-center h-screen w-screen bg-[rgb(42,37,77,0.4)] relative">
      <div className="flex flex-col justify-center items-center p-[25px] bg-[#f70067] rounded-[30px] shadow-[0_5px_70px_rgba(240,38,122,0.6),0_10px_70px_rgba(197,41,240,0.2)] md:flex-row">
        <div className="h-[300px] w-[315px] sm:w-[400px] xl:h-[600px] xl:w-[800px] rounded-[30px] overflow-hidden">
          <img
            src="/src/assets/images/2151488741.jpg"
            alt="cyberpunk"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="h-[300px] w-[315px] flex flex-col justify-center px-8">
          <h1 className="font-buyan-bold text-4xl text-pink-50 mb-6">
            Release your cage
          </h1>
          <p className="text-pink-50">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Itaque
            obcaecati, soluta voluptatum voluptate id doloribus, aut deserunt
            expedita et, tenetur alias!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
