import React, { useState } from "react";
import CommonButton from "./Button";

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="w-full bg-white shadow-sm flex items-center justify-between py-[3vh] px-[4vw]
        relative">
      {/* Logo */}
      <h1 className="text-[2.5vw] font-bold">
        nxt<span className="text-orange-500">Role</span>.AI
      </h1>

      {/* Desktop Menu */}
      <ul className="nav-desktop hidden items-center gap-[4vw]
          text-[#747474] font-medium text-[1.3vw]">
        <li className="cursor-pointer hover:text-black">How it works</li>
        <li className="cursor-pointer hover:text-black">Features</li>
        <li className="cursor-pointer hover:text-black">Testimonials</li>
        <li className="cursor-pointer hover:text-black">About</li>
      </ul>

      {/* Desktop Button */}
      {/* <button
        className="nav-desktop hidden border border-black rounded-full py-[1.2vh] px-[1.8vw]
          text-[1.4vw] font-medium hover:bg-black hover:text-white transition">
        Start my journey
      </button> */}
      <CommonButton className="nav-desktop hidden bg-white hover:bg-black hover:text-white transition">Start my journey</CommonButton>

      {/* Mobile Toggle Button */}
      <button
        className="nav-mobile-btn hidden"
        onClick={() => setOpen(!open)}
      >
        <div className="space-y-[0.4vh]">
          <span className="block w-[6vw] h-[0.5vh] bg-black"></span>
          <span className="block w-[6vw] h-[0.5vh] bg-black"></span>
          <span className="block w-[6vw] h-[0.5vh] bg-black"></span>
        </div>
      </button>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div
          className="
            absolute left-0 top-[12vh]
            w-full bg-white shadow-lg 
            py-[3vh] px-[5vw]
            flex flex-col gap-[2vh]
            text-gray-700 font-medium
            z-50
          "
        >
          <span className="cursor-pointer">How it works</span>
          <span className="cursor-pointer">Features</span>
          <span className="cursor-pointer">Testimonials</span>
          <span className="cursor-pointer">About</span>

          <button
            className="
              border border-black rounded-full 
              py-[1.8vh] px-[4vw]
              text-[3vw]
              w-fit
            "
          >
            Start my journey
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
