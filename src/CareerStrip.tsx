import React from "react";
import Icon from "./assets/spin.png";

export default function CareerStrip() {
  return (
    <div className="w-full bg-black overflow-hidden whitespace-nowrap py-[3vh]">
      <div
        className="
          flex items-center gap-[4vw] text-white font-bold 
          text-[3.5vw]   /* responsive text */
          animate-marquee
        "
      >
        <span>Build your career</span>

        <img
          src={Icon}
          alt="icon"
          className="w-[6vw] h-auto"
        />

        <span>The future awaits for you</span>

        <img
          src={Icon}
          alt="icon"
          className="w-[6vw] h-auto"
        />

        {/* Duplicate for infinite scroll */}
        <span>Build your career</span>

        <img
          src={Icon}
          alt="icon"
          className="w-[6vw] h-auto"
        />

        <span>The future awaits for you</span>

        <img
          src={Icon}
          alt="icon"
          className="w-[6vw] h-auto"
        />
      </div>
    </div>
  );
}
