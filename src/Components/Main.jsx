import React from "react";

const Main = () => {
  const navItems = [
    { href: "#about", label: "Бидний тухай" },
    { href: "#projects", label: "Төслүүд" },
    { href: "#skills", label: "Ур чадвар" },
    { href: "#contact", label: "Холбоо барих" },
  ];
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="flex flex-col lg:flex-row justify-center items-center h-[calc(100vh-50px)] w-[calc(100vw-50px)] bg-amber-200 rounded-[36px] gap-5 relative overflow-hidden">
        <div className="absolute  z-0">
          <h1 className="font-buyan-bold text-[200px] text-amber-400 opacity-20 tracking-widest">
            АНУНДЕНТ
          </h1>
        </div>
        <div className=" z-1">
          <h1 className="text-4xl font-buyan-bold text-[#02081c]">
            Smile with confidence
          </h1>
        </div>
        <div className="flex gap-5  z-1">
          {navItems.map((navs, i) => {
            return (
              <button
                key={i}
                className="px-5 py-3 rounded-[120px] text-amber-300 bg-[#02081c] font-buyan-bold"
              >
                {navs.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Main;
