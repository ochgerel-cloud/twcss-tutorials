import React from "react";

const Main = () => {
  const navItems = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="flex justify-center items-center h-[calc(100vh-50px)] w-[calc(100vw-50px)] bg-amber-200 rounded-[36px] gap-5">
        {navItems.map((navs, i) => {
          return (
            <button
              key={i}
              className="px-5 py-3 rounded-[120px] text-amber-300 bg-[#02081c]"
            >
              {navs.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Main;
