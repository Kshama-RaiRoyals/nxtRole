import React from "react";
import arrow from "./assets/arrow.png";

const CareerJourney: React.FC = () => {
  return (
    <section className="w-full bg-[#F6861F] pt-4 pb-16 overflow-hidden">
      <div className="max-w-[1400px] mx-auto relative px-11">

        <div className="w-full flex items-center justify-between relative">

          {/* LEFT TEXT */}
          <h2 className="text-white font-bold text-[clamp(20px,5vw,72px)] leading-tight">
            Start your career journey
          </h2>

          {/* RIGHT: ARROW + BUTTON */}
          <div className="relative flex items-center">

            {/* ARROW EXACT POSITION */}
            <img
              src={arrow}
              alt="arrow"
              className="
                absolute
                -left-[105px] md:-left-[125px] lg:-left-[170px] xl:-left-[260px]
                top-[100px] md:top-[105px] lg:top-[80px]
                w-24 md:w-32 lg:w-40
                pointer-events-none select-none
              "
            />

            {/* BUTTON */}
            <button
              className="
                bg-white text-black font-semibold rounded-full
                px-10 md:px-12 lg:px-14
                py-3 md:py-4 mt-[110px]
                shadow-md
                text-[clamp(14px,1vw,18px)]
                hover:scale-105 transition duration-300
                whitespace-nowrap
              "
            >
              it's free
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CareerJourney;
